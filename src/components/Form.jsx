import { useState } from "react"
import { useDispatch } from "react-redux"
import { createCustomer } from "../redux/slices/Coutomer"
import { useNavigate } from "react-router-dom"
const Form = () => {

     const navigate = useNavigate()
    const dispatch = useDispatch()
    const modul = {
        customername: '',
        product: '',
        price: '',
        discount: ''
    }
    const [formValue, setFormValue] = useState(modul)
    const [checkSubmit, setCheckSubmit] = useState(false)

    const handelInput = (e) => {
        const input = e.target
        const name = input.name
        const value = input.value
        setFormValue({
            ...formValue,
            [name]: value
        })
    }


    const addCustomer = (e) => {
        try {
            e.preventDefault()
            dispatch(createCustomer(formValue));
            setCheckSubmit(true)
            setFormValue(modul)
            navigate('/')
            setTimeout(() => setCheckSubmit(false), 1000)
        }
        catch (err) {
            console.log(err.message);
        }
      
    }
    return (
        <div className="bg-gray-200 w-full min-h-screen">
            <div className="w-6/12 bg-white p-6 mx-auto space-y-5">
                <h1 className="text-3xl text-center font-bold">Add Customer`s</h1>
                <form className="space-y-5" onSubmit={addCustomer}>
                    <div className="flex flex-col gap-2">
                        <label
                            className="text-lg text-gray-700 font-semibold">
                            Customer`name
                        </label>
                        <input
                            onChange={handelInput}
                            value={formValue.customername}
                            required
                            placeholder="Enter customer name"
                            name="customername"
                            type="text"
                            className=" p-3 rounded border border-gray-300 outline-none focus:border-gray-600"
                        />
                    </div>


                    <div className="flex flex-col gap-2">
                        <label
                            className="text-lg text-gray-700 font-semibold">
                            Product Name
                        </label>
                        <input
                            onChange={handelInput}
                            value={formValue.product}
                            required
                            placeholder="Enter product name"
                            name="product"
                            type="text"
                            className=" p-3 rounded border border-gray-300 outline-none focus:border-gray-600"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label
                            className="text-lg text-gray-700 font-semibold">
                            Price
                        </label>
                        <input
                            onChange={handelInput}
                            value={formValue.price}
                            required
                            placeholder="Enter price"
                            name="price"
                            type="number"
                            className=" p-3 rounded border border-gray-300 outline-none focus:border-gray-600"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label
                            className="text-lg text-gray-700 font-semibold">
                            Discount
                        </label>
                        <input
                            onChange={handelInput}
                            value={formValue.discount}
                            required
                            placeholder="Enter discount"
                            name="discount"
                            type="number"
                            className=" p-3 rounded border border-gray-300 outline-none focus:border-gray-600"
                        />
                    </div>

                    <button
                        disabled={
                            formValue.customername == '' ||
                            formValue.discount == '' ||
                            formValue.price == '' ||
                            formValue.product == ''
                        }
                        className="bg-indigo-500 disabled:opacity-80 opacity-100 disabled:cursor-not-allowed cursor-pointer text-white rounded-lg w-full py-2">
                        {
                            checkSubmit ?
                                'Submited !'
                                :
                                'Submit'
                        }
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Form