import { createFileRoute } from '@tanstack/react-router'
import { FaMinus } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa6";

import { FormInput } from '@/components/ui/input'
import { FormTextArea } from '@/components/ui/TextArea'
import { ImageUploader } from '@/components/ui/ImageUploader'
import { Button } from '@/components/ui/Button'
import Question from '@/components/Question/Question'

export const Route = createFileRoute('/host/quizzes/new')({
  component: CreateQuizComponent,
})

function CreateQuizComponent() {
  return (
    <div className="min-h-screen p-8 bg-[#f5efe5ca]">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-black text-amber-700 mb-8 capitalize tracking-tighter mt-4">Create New Quiz</h1>
        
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
            // error={errors.title?.message}
            // {...register('title')}
          />

          <FormTextArea
            label="description"
            placeholder="Enter a description"
            className="rounded-2xl"
            // error={errors.description?.message}
            // {...register('description')}
          />

          <FormInput
            label="Time per question"
            placeholder="Enter time"
            className="rounded-2xl"
            type='number'
            suffixNode={(
              <div className='flex gap-1'>
                <Button size='sm' variant='secondary' className='rounded-lg h-8 w-8 p-0 shadow-none hover:shadow-none'>
                  <FaPlus />
                </Button>
                <Button size='sm' variant='secondary' className='rounded-lg h-8 w-8 p-0 shadow-none hover:shadow-none'>
                  <FaMinus  />
                </Button>
              </div>
            )}
            // error={errors.title?.message}
            // {...register('title')}
          />

          <section className='mt-4'>
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-2xl font-black text-amber-700">Questions</h2>
              <Button size='sm'  className='w-fit text-sm' >
                + Add Question
              </Button>
            </div>

            <Question />
          </section>
        </form>
      </div>
    </div>
  )
}
