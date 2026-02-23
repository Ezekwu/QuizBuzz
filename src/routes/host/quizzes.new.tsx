import { createFileRoute } from '@tanstack/react-router'
import { useForm, useFieldArray, FormProvider, Controller } from 'react-hook-form';
import { FaMinus } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa6";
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
  restrictToWindowEdges,
} from '@dnd-kit/modifiers';

import { FormInput } from '@/components/ui/input'
import { FormTextArea } from '@/components/ui/TextArea'
import { ImageUploader } from '@/components/ui/ImageUploader'
import { Button } from '@/components/ui/Button'
import Question from '@/components/Question/Question'
import { ToggleSwitch } from '@/components/ui/ToggleSwitch';
import { FormSelect, type Option } from '@/components/ui/Select';


import type Quiz from '@/types/Quiz';
import type QuestionType from '@/types/Question';

const defaultValues = {
      title: '', 
      coverImage: '',
      description: '', 
      questions: [
        {
          questionText: '',
          options: [
            {
              text: '',
              order: 0,
              isCorrect: false,
            },
            {
              text: '',
              order: 1,
              isCorrect: false,
            },
          ],
          timeLimit: '',
          points: '',
          order: 0,
        }
      ],
      settings: {
        defaultTimeLimit: '',
        randomizeQuestionOrder: false,
      }

}

const pointsOptions: Option[] = [
  { value: '5', label: '5' },
  { value: '10', label: '10' },
  { value: '15', label: '15' },
  { value: '20', label: '20' },
  { value: '25', label: '25' },
]

const timeLimitOptions: Option[] = [
  { value: '20', label: '20 seconds' },
  { value: '30', label: '30 seconds' },
  { value: '40', label: '40 seconds' },
  { value: '50', label: '50 seconds' },
  { value: '60', label: '1 minute' },
]

function getBaseQuestion(order: number): QuestionType {
  return {
    questionText: '',
    options: [
      { text: '', order: 0, isCorrect: false },
      { text: '', order: 1, isCorrect: false }
    ],
    points: '',
    order: order
  }
}
export const Route = createFileRoute('/host/quizzes/new')({
  component: CreateQuizComponent,
})

function CreateQuizComponent() {
  const methods = useForm<Quiz>({
    defaultValues  
  })
  const { register, handleSubmit, control, formState: { errors } } = methods

  const { 
    fields: questionFields, 
    append: addQuestion, 
    remove: removeQuestion,
    move: moveQuestion
  } = useFieldArray({
    name: 'questions',
    control
  })

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = questionFields.findIndex((f) => f.id === active.id);
      const newIndex = questionFields.findIndex((f) => f.id === over.id);
      
      moveQuestion(oldIndex, newIndex);
      
      const updatedQuestions = arrayMove(questionFields, oldIndex, newIndex);

      updatedQuestions.forEach((_, i) => {
        methods.setValue(`questions.${i}.order`, i);
      });
    }
  }

  return (
    <div className="min-h-screen p-8 bg-[#f5efe5ca]">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-black text-amber-700 mb-8 capitalize tracking-tighter mt-4">Create New Quiz</h1>
        
        <FormProvider {...methods}>
          <form className="space-y-5">
          <ImageUploader
            name="image"
            value={null}
            onChange={() => {}}
          />
          <FormInput
            label="title"
            placeholder="Enter a descriptive title"
            className="rounded-2xl"
            error={errors.title?.message}
            {...register('title')}
          />

          <FormTextArea
            label="description"
            placeholder="Enter a description"
            className="rounded-2xl"
            error={errors.description?.message}
            {...register('description')}
          />

          <div className='flex gap-4 w-full items-center'>
              <FormSelect
                label="Time per question"
                name="settings.defaultTimeLimit"
                options={timeLimitOptions}
                placeHolder="Select time limit"
                className="rounded-2xl"
                containerClassName="flex-1"
                error={errors.settings?.defaultTimeLimit?.message}
              />

              <FormSelect
                label="Points per question"
                name="settings.defaultPoints"
                options={pointsOptions}
                placeHolder="Select points"
                className="rounded-2xl"
                containerClassName="flex-1"
                error={errors.settings?.defaultPoints?.message}
              />
          </div>

        

          <div className='py-4'>
            <Controller
              name='settings.randomizeQuestionOrder'
              control={control}
              render={({ field }) => (
                <ToggleSwitch
                  label="Randomize questions order?"
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
          </div>

          <section className='mt-4'>
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-2xl font-black text-amber-700">Questions</h2>
              <Button type='button' onClick={() => addQuestion(getBaseQuestion(questionFields.length))} size='sm'  className='w-fit text-sm' >
                + Add Question
              </Button>
            </div>

            <div className='grid gap-4'>
              <DndContext 
                sensors={sensors}
                modifiers={[restrictToVerticalAxis, restrictToWindowEdges]}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext 
                  items={questionFields.map(f => f.id)}
                  strategy={verticalListSortingStrategy}
                >
                  {questionFields.map((question, index) => (
                    <Question key={question.id} id={question.id} index={index} control={control} removeQuestion={removeQuestion} order={question.order}/>
                  ))}
                </SortableContext>
              </DndContext>
            </div>
          </section>
          </form>
        </FormProvider>
      </div>
    </div>
  )
}
