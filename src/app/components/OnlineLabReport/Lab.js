'use client'
// Original code commented out to resolve build errors
import { useState } from "react";


const Lab = ({ labData }) => {

    const block = labData?.layout?.find(b => b.blockType === 'formBlock');
    const formConfig = block?.form;
    const heroTitle = labData?.hero?.richText?.root?.children[0]?.children[0]?.text || "Online Lab Reports";
    const introText = block?.introContent?.root?.children[0]?.children[0]?.text || "Please enter details.";
    const PAYLOAD_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
    const bgImage = labData?.hero?.media?.url ? `${PAYLOAD_URL}${labData.hero.media.url}` : null;


    const initialState = {
        userID: "",
        pin: "",
    }
    const [labForm, setLabForm] = useState(initialState);
    const [error, setError] = useState("");
    console.log(labForm);

    const handleChange = (e) => {
        console.log("change");
        const { name, value } = e.target;
        setLabForm(prev => ({
            ...prev,
            [name]: value,
        }));
    }

    const validateForm = () => {
        if (!labForm.userID.includes('@')) {
            return "Invalid userID Format";
        }
        if (!labForm.userID || !labForm.pin) {
            return "Please fill the credentials";
        }
        return null;
    };

    const handleSubmitBtn = async (e) => {
        e.preventDefault();

        const validateError = validateForm();
        if (validateError) {
            setError(validateError);
            return;
        }
        try {
            const res = await fetch('/api/login', {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(labForm)

            })

            if (!res.ok) throw new Error("Invalid Credentials");

            const data = await res.json();
            console.log("Reports", data);


        } catch (error) {
            setError(error.message);
        }


    }
    return (
        <>
            <section className="flex min-h-[70vh] flex-col items-center justify-center bg-[#f5f5f5] font-[Arial,Helvetica,sans-serif]">
                <div className="relative top-0 left-0 z-[1] h-[300px] w-full">{bgImage && <img className="absolute inset-0 h-full w-full object-cover" src={bgImage} alt="" />}</div>
                <div className="absolute top-[32%] left-1/2 z-[2] -translate-x-1/2 -translate-y-1/2 text-white">
                    <h1 className="text-center font-[family-name:var(--font-poppins)] text-[80px]">{heroTitle}</h1>
                </div>
                <div className="w-full max-w-[420px] py-[5%] text-center" >
                    <div>
                        <h1 className="text-[30px] font-medium text-[#222]">{heroTitle}</h1>
                        <p className="mb-[30px] text-[14px] text-[#555]">{introText}</p>
                    </div>
                    <div className="mb-5">
                        <form className="flex flex-col gap-4" onSubmit={handleSubmitBtn}>

                            {formConfig?.fields?.map((field) => (
                                <div key={field.id}> {/* Use a div instead of label */}
                                    {/* <label htmlFor={field.blockName}>{field.label}</label> */}
                                    <input
                                        id={field.blockName}
                                        type={field.blockName === 'pinCode' ? 'password' : 'email'}
                                        placeholder={field.label}
                                        name={field.blockName}
                                        onChange={handleChange}
                                        value={labForm[field.blockName] || ""}
                                        className="h-[34px] w-full rounded border border-[#ccc] px-3 py-[6px] text-[14px] leading-[1.42857143px] outline-none transition-colors duration-200 focus:border-[#2f74c0]"
                                    />
                                </div>
                            ))}

                            <button
                                className="w-full cursor-pointer rounded-md border-0 bg-[#337ab7] px-4 py-5 text-[18px] font-medium leading-[1.33333px] text-white transition-colors duration-200 hover:bg-[#255f9d]"
                                type="submit"
                            >
                                {formConfig?.submitButtonLabel || "Sign In"}
                            </button>
                            {error && <p className="mt-4 text-[#ff0000]">{error}</p>}
                        </form>
                    </div>
                    <div className="mt-[10px]">
                        <p className="mt-4 text-[13px] text-[#777]">Copy Right 2024 | <a className="text-[#2f74c0] no-underline hover:underline" href="">Terms of Use</a>   </p>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Lab;



