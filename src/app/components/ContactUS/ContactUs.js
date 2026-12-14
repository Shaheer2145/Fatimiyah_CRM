'use client'
import { useState } from 'react';
import effects from './Contact.module.css';
import { MapPin, Phone, Mail } from "lucide-react";

const styles = {
    contactPage: 'relative mx-[5%] font-[Arial,sans-serif] max-[576px]:mx-4',
    pageBackground: 'absolute inset-0 h-full w-full object-cover',
    labPageOverlay: 'top-0 left-0 z-[1] h-[300px] w-full',
    mainTitle: 'absolute top-[30%] left-1/2 z-[2] -translate-x-1/2 -translate-y-1/2 text-white',
    mainTitleText: 'text-center font-[family-name:var(--font-poppins)] text-[80px]',
    contactBox: 'relative flex gap-10 bg-white p-12 max-[992px]:flex-col max-[576px]:p-6',
    left_part: 'block flex-1',
    right_part: 'block flex-1',
    leftContent: '[&_h1]:mb-6 [&_h1]:text-[28px] [&_h1]:font-semibold [&_p]:mb-8 [&_p]:text-[16px] [&_p]:leading-[1.6] [&_p]:text-[#555]',
    contactWays: 'flex w-full flex-col gap-5',
    contactItem: 'mb-5 flex w-full items-center gap-[15px]',
    iconCircle: 'flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-[rgba(217,73,72,.1)] transition-all duration-300',
    formHeading: '[&_h1]:mb-6 [&_h1]:text-[28px] [&_h1]:font-semibold',
    form: '[&_form]:grid [&_form]:grid-cols-2 [&_form]:gap-4 [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-[#ccc] [&_input]:px-4 [&_input]:py-[6px] [&_input]:text-[14px] [&_input]:outline-none [&_input:focus]:border-[#0070f3] [&_textarea]:col-span-2 [&_textarea]:h-[120px] [&_textarea]:w-full [&_textarea]:resize-none [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-[#ccc] [&_textarea]:px-4 [&_textarea]:py-[6px] [&_textarea]:text-[14px] [&_textarea]:outline-none [&_textarea:focus]:border-[#0070f3]',
    submitBtn: 'mt-[10px] cursor-pointer rounded-lg border-0 bg-[#d94948] p-[14px] text-[15px] font-semibold text-white transition-colors duration-300',
    successText: `${effects.successAnimation} mt-6 rounded-lg border border-[#10b981] bg-[#d1fae5] p-4 text-center text-[.95rem] font-medium text-[#065f46]`,
};
function ContactUs({ contactData }) {
    if (contactData) {
        console.log('the contact page has been connected', contactData);

    }

    const contactBlock = contactData?.layout?.find(b => b.blockType === 'content');
    console.log(contactBlock);

    const formBlock = contactData?.layout?.find(b => b.blockType === 'formBlock');
    console.log(formBlock);

    const formFields = formBlock?.form?.fields || [];
    console.log(formFields);

    const contactInfo = contactBlock?.columns?.[0]?.groupSection;
    console.log(contactInfo);
    const PAYLOAD_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
    const bgImage = contactData?.hero?.media?.url ? `${PAYLOAD_URL}${contactData.hero.media.url}` : null;
    const heroTitle = contactData?.hero?.richText?.root?.children[0]?.children[0]?.text || "Online Lab Reports";

    const initialState = {
        firstName: "",
        lastName: "",
        subject: "",
        email: "",
        message: " "
    };

    const [formData, setFormData] = useState(initialState);
    const [successMsg, setSuccessMsg] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        console.log("change");
    }
    const validateForm = () => {
        if (!formData.firstName.trim() || !formData.lastName.trim()) {
            setError("Please provide your full name");
            return;
        }

        if (!formData.email.includes('@')) {
            setError("Please your Email format is incorrect");
            return;
        }
        return null;
    }


    const handleSubmitForm = async (e) => {


        e.preventDefault();

        setLoading(true);
        const validateError = validateForm();
        if (validateError) {
            setError("Invalid");
            return;
        }
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-type": "application/json" },
                body: JSON.stringify(formData)
            })
        } catch (error) {
            setError(error.message);
        }

        setTimeout(() => {
            // setFormData(initialState);
            setLoading(false);
            setError(true);
        }, 3000);

        console.log(formData)

        setFormData({
            firstName: "",
            lastName: "",
            email: "",
            subject: "",
            message: ""
        });
    }
    const getIcon = (text) => {
        if (text.includes('@')) return <Mail />;
        if (text.includes('021')) return <Phone />;
        return <MapPin />;
    };
    return (
        <>
            <section className={styles.contactPage}>
                {bgImage && <img className={styles.pageBackground} src={bgImage} alt="" />}
                <div className={styles.labPageOverlay}></div>
                <div className={styles.mainTitle}>
                    <h1 className={styles.mainTitleText}>{heroTitle}</h1>
                </div>
                <div className={styles.contactBox}>
                    <div className={styles.left_part}>
                        <div className={styles.leftContent}>
                            <h1>{contactInfo?.mainTitle}</h1>
                            <p>{contactInfo?.description?.root?.children[0]?.children[0]?.text}</p>
                        </div>
                        <div className={styles.contactWays}>

                            {contactInfo?.features?.map((f) => (
                                <div key={f.id} className={styles.contactItem}>
                                    <span className={styles.iconCircle}>
                                        {getIcon(f.FeatureText)}
                                    </span>
                                    <p>{f.FeatureText}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className={styles.right_part}>
                        <div className={styles.formHeading}>
                            <h1>Leave Us Your Info</h1>
                        </div>
                        <div className={styles.form}>
                            {error &&
                                <p>{error}</p>
                            }
                            <form onSubmit={handleSubmitForm}>
                                {formFields.map((field) => {
                                    // Check if the field is a textarea
                                    if (field.blockType === 'textarea') {
                                        return (
                                            <textarea
                                                key={field.id}
                                                placeholder={field.label}
                                                name={field.name || "message"} // Ensure name matches your state
                                                value={formData[field.name] || ""}
                                                onChange={handleChange}
                                                required={field.required}
                                                className={styles.formInput}
                                            />
                                        );
                                    }
                                    return (
                                        <input
                                            key={field.id}
                                            type={field.blockType === 'email' ? 'email' : 'text'}
                                            placeholder={field.label}
                                            name={field.name}
                                            value={formData[field.name] || ""}
                                            onChange={handleChange}
                                            required={field.required}
                                            className={styles.formInput}
                                        />
                                    );
                                })}
                                <button
                                    className={styles.submitBtn}
                                    onClick={handleSubmitForm}
                                    type='submit'
                                >
                                    {loading ? "Sending..." : formBlock?.form?.submitButtonLabel}
                                </button>

                                {successMsg &&
                                    <p className={styles.successText}>Thanks for your response. Our team will get back to you shortly</p>
                                }
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default ContactUs
