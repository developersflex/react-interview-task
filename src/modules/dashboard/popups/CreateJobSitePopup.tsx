import {Dialog} from "primereact/dialog";
import React, {useState} from "react";
import {Controller, useForm} from 'react-hook-form';
import {yupResolver} from "@hookform/resolvers/yup";
import * as yup from "yup";
import '../styles/create-job-site-popup.scss'
import ActionButton from "../../../components/buttons/ActionButton";
import ServiceDropdown from "../components/ServiceDropdown";
import StatusDropdown from "../components/StatusDropdown";
import '../../../styles/forms.scss'
import CustomizedInput from "../../../components/fields/CustomizedInput";
import api from '../../../axios/api'
import {generateGuid} from '../../../helpers/helpers'

const CreateJobSitePopup = ({trigger, data, onJobSiteCreated}) => {
    const [visible, setVisible] = useState(false);
    const [isLoading, setIsloading] = useState(false)
    const {
        register,
        control,
        handleSubmit,
        reset,
        setValue,
        formState: {errors},
    } = useForm({
        resolver: yupResolver(yup.object().shape({
            name: yup.string().required("Name is required"),
            category_included: yup
                .array()
                .min(1, 'Category is required')
                .required('Category is required'),
            status: yup.string().required("Status is required"),
        })),
        defaultValues: {
            name: "",
            category_included: [],
            status: ''
        },
    });
    const open = () => setVisible(true);
    const close = () => {
        setVisible(false);
    }

    const triggerWithClick = React.cloneElement(trigger, {
        onClick: open,
    })

    const onSubmit = async (params) => {
        setIsloading(true)
        api.post("/jobsites", {
            id: generateGuid(),
            ...params
        })
            .then((res) => {
                close();
                setIsloading(false)
                onJobSiteCreated()
                reset();
            })
            .catch((err) => {
                setIsloading(false)
                console.error(err);
            });
    }

    return (
        <>
            {triggerWithClick}
            <Dialog className="create-popup" header="Create Job" visible={visible} onHide={close} draggable={false}
                    modal>
                <div className="create-popup__header">
                    <span>
                        <i className="pi pi-info-circle"></i>
                    </span>
                    <p>
                        Informative piece of text that can be used regarding this modal.
                    </p>
                </div>

                <form className="form-grid">
                    <div className="form-group full">
                        <label>Name</label>
                        <CustomizedInput {...register('name')} type="input" placeholder="Type the jobsite’s name"/>
                        <p className="form-field__error">{errors.name?.message}</p>
                    </div>
                    <div className="form-group half">
                        <label>Category Included</label>
                        <Controller
                            name="category_included"
                            control={control}
                            render={({field}) => (
                                <ServiceDropdown
                                    id="category_included"
                                    {...field}
                                />
                            )}
                        />
                        <p className="form-field__error">{errors.category_included?.message}</p>
                    </div>
                    <div className="form-group half">
                        <label>Status</label>
                        <Controller
                            name="status"
                            control={control}
                            render={({field}) => (
                                <StatusDropdown
                                    id="status"
                                    value={field.value}
                                    onChange={field.onChange}
                                />
                            )}
                        />
                        <p className="form-field__error">{errors.status?.message}</p>
                    </div>
                </form>

                <div className="create-popup__footer">
                    <ActionButton name="Cancel Changes" icon="pi pi-times" color="red" onClick={close}/>
                    <ActionButton name={isLoading ? 'Saving...' : 'Save Changes'} icon="pi pi-check" color="green"
                                  onClick={handleSubmit(onSubmit)} disabled={isLoading} />
                </div>
            </Dialog>
        </>
    )
}

export default CreateJobSitePopup