import { useState } from "react"
  import type { NumberSchema, StringSchema } from 'yup'

interface ChildProps {
  onSend: (value: string) => void
  placeholder: string
  validationSchema: NumberSchema | StringSchema
}

export const Input: React.FC<ChildProps> = (
  { 
    onSend, 
    placeholder = '',
    validationSchema,
  }: ChildProps
) => {
  const [inputValue, setInputValue] = useState<string | undefined>('')
  const [error, setError] = useState<string>('')

  const search = async (): Promise<void>  => {
    try {
      await validationSchema.validate(inputValue, { abortEarly: false })
      onSend(inputValue ?? '')
    } catch (error: any) {
      let formattedErrors: string = ''

      error.inner.forEach((validationError: any) => {
        formattedErrors = validationError.message ?? ''
      })

      setError(formattedErrors)
    }
  }

  return (
    <form action={search}>
       <input 
          placeholder={placeholder}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        {error}
    </form>
  )
}