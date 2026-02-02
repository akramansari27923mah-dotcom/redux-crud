import { NavLink } from "react-router-dom"
import { useSelector } from "react-redux"
import { deleteCustomer } from "../redux/slices/Coutomer"
import { useDispatch } from "react-redux"
const Home = () => {
const dispatch = useDispatch()
    const { customerSlice } = useSelector((res) => res)

    const costumerData = [
        {
            costumerName: 'akram ansari',
            product: 'T-shirt',
            price: 2000,
            discount: 15
        },
        {
            costumerName: 'akram ansari',
            product: 'T-shirt',
            price: 200,
            discount: 15
        },
    ]

    const onDeleteCustomer = (index) => {
        dispatch(deleteCustomer(index))
    }

    return (
        <div className='bg-gray-200 w-full h-screen'>
            <div className='bg-white w-7/12 p-6 mx-auto space-y-8'>
                <h1 className='text-4xl font-semibold text-center'>
                    Redux-Crud-App
                </h1>

                <div className='flex items-center justify-between'>
                    <h1 className='text-2xl font-bold text-gray-500'>
                        Customer`s
                    </h1>
                    <NavLink
                        to='/customerform'
                        className="flex items-center duration-300 transition-all hover:scale-105 cursor-pointer gap-2 bg-indigo-500 text-white rounded-sm font-semibold px-4 py-2 text-lg">
                        <i className="ri-sticky-note-add-line text-2xl font-light"></i>
                        New Customer
                    </NavLink>
                </div>

                <table className="w-full">
                    <thead className="bg-gray-200">
                        <tr className=" font-semibold">
                            <th className="py-3">
                                S`No
                            </th>
                            <th>
                                Customer`s Name
                            </th>
                            <th>
                                Products
                            </th>
                            <th>
                                Price
                            </th>
                            <th>
                                Discount
                            </th>
                            <th>
                                Action
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {
                            customerSlice.map((item, index) => (
                                <tr className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-100'} text-center`} key={index}>
                                    <td className="py-3 ">
                                        {index + 1}
                                    </td>
                                    <td>
                                        {item.customername}
                                    </td>
                                    <td>
                                        {item.product}
                                    </td>
                                    <td>
                                        ₹{item.price.toLocaleString()}
                                    </td>
                                    <td>
                                        {item.discount}%
                                    </td>
                                    <td className="space-x-3">
                                        <button>
                                            <i className="ri-image-edit-line text-xl text-green-500 cursor-pointer"></i>
                                        </button>
                                        <button onClick={() => onDeleteCustomer(index)}>
                                            <i className="ri-delete-bin-line text-xl text-rose-500 cursor-pointer"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Home