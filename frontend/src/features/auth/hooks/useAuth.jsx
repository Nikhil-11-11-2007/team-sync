import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { loginEmployee, registerEmployee } from '../state/auth/authAction'

export const useAuth = () => {
    const dispatch = useDispatch()
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting },
    } = useForm({
        defaultValues: { email: '', password: '', rememberMe: false },
        mode: 'onTouched',
    })

    const rememberMe = watch('rememberMe')

    const onRegisterSubmit = (data) => {
        // Connect your login API / auth action here
        dispatch(registerEmployee(data))
    }

    const onLoginSubmit = (data) => {
        dispatch(loginEmployee(data))
    }

    return {
        register,
        handleSubmit,
        errors,
        isSubmitting,
        rememberMe,
        onRegisterSubmit,
        onLoginSubmit
    }
}