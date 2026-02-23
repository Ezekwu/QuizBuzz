import { useFieldArray, useFormContext, Controller, type Control, type UseFieldArrayRemove } from "react-hook-form";
import { RiDraggable } from "react-icons/ri";
import { IoClose } from "react-icons/io5";
import { LuTrash2 } from "react-icons/lu";
import { FaPlus } from "react-icons/fa6";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  arrayMove
} from '@dnd-kit/sortable';
import {
  restrictToVerticalAxis,
  restrictToWindowEdges
} from '@dnd-kit/modifiers';

import type Quiz from "@/types/Quiz";
import type Option from "@/types/Option";

import { Button } from "../ui/Button";
import { FormInput } from "../ui/input";
import { Checkbox } from "../ui/Checkbox";

interface Props {
  id: string;
  index: number;
  control: Control<Quiz>;
  removeQuestion: UseFieldArrayRemove;
  order: number;
}

interface SortableOptionProps {
  option: Option & { id: string };
  optionIndex: number;
  questionIndex: number;
  control: Control<Quiz>;
  removeOption: (index: number) => void;
  canRemove: boolean;
  questionErrors: any;
}

function SortableOption({ option, optionIndex, questionIndex, control, removeOption, canRemove, questionErrors }: SortableOptionProps) {
  const { register, setValue, getValues } = useFormContext<Quiz>();

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: option.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : 1,
  };

  function selectCorrectOption(value: boolean) {
    if (value) {
      const options = getValues(`questions.${questionIndex}.options`);
      options.forEach((_, i) => {
        if (i !== optionIndex) {
          setValue(`questions.${questionIndex}.options.${i}.isCorrect`, false);
        }
      });
    }
  }

  return (
    <div
      key={option.id}
      ref={setNodeRef}
      style={style}
      className="flex gap-2"
    >
      <Controller
        name={`questions.${questionIndex}.options.${optionIndex}.isCorrect`}
        control={control}
        render={({ field }) => (
          <Checkbox
            checked={field.value}
            onChange={(checked) => {
              selectCorrectOption(checked);
              field.onChange(checked);
            }}
          />
        )}
      />

      <FormInput
        placeholder={`Enter option ${optionIndex + 1}`}
        className={`border-none shadow-none focus:shadow-none h-11 bg-[#f7f0e5] rounded-lg flex-1 transition-all duration-150 ${
          isDragging ? 'ring-2 ring-amber-600 rounded-lg' : ''
        }`}
        error={questionErrors?.options?.[optionIndex]?.text?.message}
        {...register(`questions.${questionIndex}.options.${optionIndex}.text`)}
      />

      <div className="flex gap-1">
        <button
          type="button"
          {...attributes}
          {...listeners}
          className="cursor-grab bg-[#f7f0e5] hover:bg-[#e3d5bd] rounded p-2 transition-colors duration-200 ease-in-out"
        >
          <RiDraggable className="text-2xl text-amber-800" />
        </button>

        {canRemove && (
          <button
            type="button"
            onClick={() => removeOption(optionIndex)}
            className="cursor-pointer rounded p-2"
          >
            <LuTrash2 className="text-2xl text-red-600 hover:text-red-700" />
          </button>
        )}
      </div>
    </div>
  );
}

export default function Question({ id, index, control, removeQuestion, order }: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 20 : 1,
    opacity: isDragging ? 0.5 : 1,
  };

  const { formState: { errors }, setValue } = useFormContext<Quiz>();

  const { fields: options, append: addOption, remove: removeOption, move: moveOption } = useFieldArray({
    name: `questions.${index}.options`,
    control
  });

  const optionSensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  function handleOptionDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = options.findIndex((o) => o.id === active.id);
      const newIndex = options.findIndex((o) => o.id === over.id);

      moveOption(oldIndex, newIndex);

      const updatedOptions = arrayMove(options, oldIndex, newIndex);
      updatedOptions.forEach((_, i) => {
        setValue(`questions.${index}.options.${i}.order`, i);
      });
    }
  }

  const questionErrors = errors.questions?.[index];
  const { register } = useFormContext<Quiz>();

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-start relative gap-2 w-full"
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        className="absolute top-0 -left-[38px] cursor-grab bg-[#ede1cd] hover:bg-[#e3d5bd] rounded z-10 p-1"
      >
        <RiDraggable className="text-2xl text-amber-800" />
      </button>
      <div className="bg-[#fefcf8] flex-1 rounded-2xl border border-[#EFDCCB] p-4 w-full">
        <FormInput
          label="Question"
          placeholder="Enter a question"
          className="border-none shadow-none focus:shadow-none h-12 bg-[#f7f0e5] rounded-lg"
          error={questionErrors?.questionText?.message}
          {...register(`questions.${index}.questionText`)}
        />
          <div className="mt-4">
            <h3 className="mb-2 text-amber-800 font-medium text-sm">Options</h3>
            <DndContext
              sensors={optionSensors}
              collisionDetection={closestCenter}
              modifiers={[restrictToVerticalAxis, restrictToWindowEdges]}
              onDragEnd={handleOptionDragEnd}
            >
              <SortableContext
                items={options.map(o => o.id)}
                strategy={verticalListSortingStrategy}
              >
                <div className="space-y-2">
                    {options.map((option, optionIndex) => (
                      <SortableOption
                        key={option.id}
                        option={option}
                        optionIndex={optionIndex}
                        questionIndex={index}
                        control={control}
                        removeOption={removeOption}
                        canRemove={options.length > 2}
                        questionErrors={questionErrors}
                      />
                    ))}
                </div>
              </SortableContext>
            </DndContext>

            <Button
              type="button"
              onClick={() => addOption({ text: '', order: options.length, isCorrect: false })}
              size="sm"
              variant="ghost"
              className="gap-1 p-0 font-semibold mt-2"
            >
              <FaPlus /> Add Option
            </Button>
          </div>
      </div>
      {order > 0 && (
        <button onClick={() => removeQuestion(index)} type="button" className="cursor-pointer">
          <IoClose className="text-2xl text-amber-800" />
        </button>
      )}
    </div>
  )
}
