import {Dialog} from "primereact/dialog";
import React, {useEffect, useState} from "react";
import {useForm} from 'react-hook-form';
import {yupResolver} from "@hookform/resolvers/yup";
import * as yup from "yup";
import '../../../styles/forms.scss'
import '../styles/edit-category-item-popup.scss'
import CustomizedInput from "../../../components/fields/CustomizedInput";
import api from '../../../axios/api'
import ActionButton from "../../../components/buttons/ActionButton";

const EditCategoryItemPopup = ({visible, onHide, data, onItemUpdated}) => {
    const [isLoading, setIsloading] = useState(false)
    const itemSchema = yup.object().shape({
        item: yup.string().required('Item is a required field.'),
        quantity: yup
            .number()
            .typeError('Quantity must be a number.')
            .required('Quantity is a required field.')
            .positive('Quantity must be a positive number.')
            .integer('Quantity must be a whole number.'),
        description: yup.string().optional(),
        note: yup.string().optional(),
    })
    const {
        register,
        handleSubmit,
        reset,
        formState: {errors},
    } = useForm({
        resolver: yupResolver(itemSchema),
        defaultValues: {
            id: data.inventoryId,
            name: data.name,
            item: '',
            quantity: '',
            description: '',
            note: ''
        },
    });

    useEffect(() => {
        if (data?.rowData) {
            reset({
                id: data.rowId,
                name: data.name,
                item: data.rowData.item || '',
                quantity: data.rowData.quantity || '',
                description: data.rowData.description || '',
                note: data.rowData.note || ''
            });
        }
    }, [data, reset]);

    const onSubmit = async (params) => {
        setIsloading(true);

        const updatedItems = data.inventoryItems.items.map(item =>
            item.id === data.rowId ? { ...item, ...params } : item
        );

        const updatedInventory = { ...data.inventoryItems, items: updatedItems };

        api.put(`/inventory/${data.inventoryId}`, updatedInventory)
            .then((res) => {
                setIsloading(false)
                onItemUpdated()
                onHide();
                reset();
            })
            .catch((err) => {
                setIsloading(false)
                console.error(err);
            });
    };

    return (
        <>
            <Dialog className="edit-popup" header="Title" visible={visible} onHide={onHide} draggable={false}
                    modal>
                <div className="edit-popup__header">
                    <span>
                        <i className="pi pi-info-circle"></i>
                    </span>
                    <p>
                        Informative piece of text that can be used regarding this modal.
                    </p>
                </div>
                <form className="form-grid">
                    <div className="form-group">
                        <label>Item</label>
                        <CustomizedInput {...register('item')} type="input"
                                         placeholder="Type an item"/>
                        <p className="form-field__error">{errors.item?.message}</p>
                    </div>
                    <div className="form-group">
                        <label>Quantity</label>
                        <CustomizedInput {...register('quantity')} type="input"
                                         placeholder="Set a quantity"/>
                        <p className="form-field__error">{errors.quantity?.message}</p>
                    </div>
                    <div className="form-group full">
                        <label>Description</label>
                        <CustomizedInput {...register('description')} type="textarea"
                                         placeholder="Type the description..."/>
                        <p className="form-field__error">{errors.description?.message}</p>
                    </div>
                    <div className="form-group full">
                        <label>Notes</label>
                        <CustomizedInput {...register('note')} type="textarea"
                                         placeholder="Type a note..."/>
                        <p className="form-field__error">{errors.note?.message}</p>
                    </div>
                </form>


                <div className="edit-popup__footer">
                    <ActionButton name={isLoading ? 'Saving...' : 'Save Changes'} icon="pi pi-check" color="green"
                                  onClick={handleSubmit(onSubmit)} disabled={isLoading}/>
                </div>
            </Dialog>
        </>
    )
}

export default EditCategoryItemPopup