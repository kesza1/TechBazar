
import React, { useContext } from 'react'
import { CategContext } from '../../context/CategContext'
import { UserContext } from '../../context/UserContext'
import { useForm } from 'react-hook-form'
import Swal from 'sweetalert2'
import { addProduct } from '../../api'

export const AddProduct = () => {
    const { categories = [], conditions = [] } = useContext(CategContext) || {}
    const { user } = useContext(UserContext)
    const { register, handleSubmit, formState: { errors }, reset } = useForm()

    console.log(categories, conditions, user?.uid)

    const addNewProduct = async (data) => {
        console.log(data)
        console.log(user?.uid)

        const newProduct = { ...data, uid: user?.uid, images: [] }

        try {
            await addProduct(newProduct)
            console.log('Sikeres hozzáadás')
            Swal.fire("Sikeres hirdetés közzététel!");
            reset()
        } catch (error) {
            console.log(error)
            Swal.fire({icon:"error", title:"Hoppá", text:"Hiba a hirdetés feladása során"})
        }
    }

    return (
        <div>
            <h1>Hirdetés feladása</h1>

            <form onSubmit={handleSubmit(addNewProduct)}>

                <fieldset className="fieldset">
                    <p className="label">Termék neve</p>
                    <input type="text" className="input"
                        {...register('title', { required: "A termék neve kötelező!" })}
                    />
                   {errors.title?.message && <p className='text-sm text-error'>{errors.title.message}</p>}
                </fieldset>

                <fieldset className="fieldset">
                    <p className="label">Kategória</p>
                    <select className='select'
                        {...register('categoryId', { required: "Válassz kategóriát!" })}
                    >
                        <option value="">Válassz kategóriát</option>
                        {categories.map(obj =>
                            <option key={obj.id} value={obj.id}>{obj.name}</option>
                        )}
                    </select>
                    {errors.categoryId?.message && <p className='text-sm text-error'>{errors.categoryId.message}</p>}
                </fieldset>

                <fieldset className="fieldset">
                    <p className="label">Állapot</p>
                    <select className='select'
                        {...register('conditionId', { required: "Válassz állapotot!" })}
                    >
                        <option value="">Válassz állapotot</option>
                        {conditions.map(obj =>
                            <option key={obj.id} value={obj.id}>{obj.name}</option>
                        )}
                    </select>
                  {errors.conditionId?.message && <p className='text-sm text-error'>{errors.conditionId.message}</p>}
                </fieldset>

                <fieldset className="fieldset">
                    <p className="label">Termék ára</p>
                    <input type='number' className="input"
                        {...register('price', {
                            required: "Adj meg egy árat",
                            min: { value: 1, message: "Az ár legalább 1 forint legyen" }
                        })}
                    />
                  {errors.price?.message && <p className='text-sm text-error'>{errors.price.message}</p>}
                </fieldset>

                <fieldset className="fieldset">
                    <p className="label">Termék leírása</p>
                    <textarea className="textarea" placeholder="Leírás"
                        {...register('description', {
                            required: "Adj meg egy leírást",
                            minLength: { value: 10, message: "Egy rövid leírás kötelező" }
                        })}
                    />
                 {errors.description?.message && <p className='text-sm text-error'>{errors.description.message}</p>}
                </fieldset>

                <label className='label'>Termékképek</label>
                <div>Képfeltöltés</div>

                <button type='submit' className='btn btn-primary'>
                    Hirdetés közzététele
                </button>

                <button type='button' className='btn btn-error' onClick={() => reset()}>
                    Törlés
                </button>

            </form>
        </div>
    )
}
