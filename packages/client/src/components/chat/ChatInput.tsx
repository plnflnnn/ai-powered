import { useForm } from 'react-hook-form';
import { Button } from '../ui/button';
import { FaArrowUp } from 'react-icons/fa';

type Props = {
   onSubmit: (data: ChatFormData) => void;
};

export type ChatFormData = {
   prompt: string;
};

const ChatInput = ({ onSubmit }: Props) => {
   const { register, handleSubmit, reset, formState } = useForm<ChatFormData>();

   const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' && !e.shiftKey) {
         e.preventDefault();
         handleFormSubmit();
      }
   };

   const handleFormSubmit = handleSubmit((data) => {
      reset({ prompt: '' });
      onSubmit(data);
   });

   return (
      <form
         onSubmit={handleFormSubmit}
         onKeyDown={handleKeyDown}
         className='flex flex-col gap-2 items-end border-2 border-gray-300 rounded-xl p-2'
      >
         <textarea
            {...register('prompt', {
               required: true,
               validate: (value) => value.trim().length > 0,
            })}
            className='border-0 resize-none w-full p-2 rounded-xl focus:outline-none'
            placeholder='Ask anything'
            maxLength={1000}
            autoFocus={true}
         />
         <Button
            type='submit'
            className='w-10 h-10 rounded-full'
            disabled={formState.isSubmitting || !formState.isValid}
         >
            <FaArrowUp />
         </Button>
      </form>
   );
};

export default ChatInput;
