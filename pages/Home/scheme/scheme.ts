import * as Yup from 'yup'

export const searchScheme = Yup.string()
    .typeError('Это должна быть строка')