import NumberedStepsSection from '../NumberedStepsSection';
import { recruitmentSteps } from './careerData';

export default function RecruitmentProcess() {
    return <NumberedStepsSection eyebrow="How to Join" title="Our Recruitment Process" id="recruitment-process-heading" steps={recruitmentSteps} connectors />;
}
