import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import Swal from 'sweetalert2'
import { useNavigate } from 'react-router'
import { UserContext } from '../../context/UserContext'
const { user, updateUser, deleteAccount } = useContext(UserContext)
const navigate = useNavigate()
export const UserProfile = () => {
    const { user, updateUser } = useContext(UserContext)
    const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm()

    const handleUpdate = async (data) => {
        try {
            await updateUser(data.file[0])
            Swal.fire("Sikeres profil módosítás!")
            reset()
        } catch (error) {
            console.log("Hiba a profil frissítése során:", error)
            Swal.fire({ icon: "error", title: "Hoppá", text: "Hiba a profil frissítése során" })
        }
    }
    const handleDelete = async () => {
    const result = await Swal.fire({
        icon: "warning",
        title: "Biztos törölni szeretnéd a fiókodat?",
        text: "Add meg a jelszavad a törléshez:",
        input: "password",
        inputValidator: (value) => !value && "Add meg a jelszavad!",
        showCancelButton: true,
        confirmButtonText: "Törlés",
        cancelButtonText: "Mégse"
    })
    if (!result.isConfirmed) return

    try {
        await deleteAccount(result.value)
        await Swal.fire("A fiókod törölve lett!")
        navigate('/')
    } catch (error) {
        console.log("Hiba a fiók törlésekor:", error)
        Swal.fire({ icon: "error", title: "Ajjajj", text: "A fiók törlése nem sikerült" })
    }
}

    return (
        <div>
            <h1>Profil módosítása</h1>
            <p>Felhasználó név: {user?.displayName}</p>
            <p>Email cím: {user?.email}</p>
            {user?.photoURL && <img src={user.photoURL} alt="avatar" className="w-24 h-24 rounded-full object-cover" />}

            <form onSubmit={handleSubmit(handleUpdate)}>
                <fieldset className="fieldset">
                    <p className="label">Új profilkép</p>
                    <input type="file" accept="image/*" className="file-input"
                        {...register('file', { required: "Válassz ki egy képet!" })}
                    />
                    {errors.file?.message && <p className='text-sm text-error'>{errors.file.message}</p>}
                </fieldset>

                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                    {isSubmitting ? "Feltöltés..." : "Profil frissítése"}
                </button>
            </form>
            <button type="button" className="btn btn-error" onClick={handleDelete}>
    Fiók törlése
</button>
        </div>
    )
}