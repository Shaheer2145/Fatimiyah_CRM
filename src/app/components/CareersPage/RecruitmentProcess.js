import NumberedStepsSection from '../NumberedStepsSection';

export default function RecruitmentProcess({ title, steps }) {
    if (!steps?.length) return null;
    return <NumberedStepsSection title={title} id="recruitment-process-heading" steps={steps} connectors />;
}
