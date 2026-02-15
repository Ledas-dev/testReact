import * as Yup from 'yup'

export const priceWithNDSScheme = Yup.number()
    .required('Ввод суммы обязателен')
    .typeError('Сумма должна быть числом')
    .min(0, 'Сумма должна быть >= 0')
    .transform((value, originalValue) =>
      originalValue === '' ? undefined : Number(originalValue))