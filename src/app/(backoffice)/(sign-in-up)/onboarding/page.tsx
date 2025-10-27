import ContainerCard from '@/components/ContainerCard';
import OnboardingForm from '@/components/forms/OnboardingForm';
import Snowfall from '@/components/SnowFall';
import { ensureAuth } from '../../../../../hooks/ensureAuth';
import { redirectIfOnboarded } from '../../../../../hooks/redirectIfOnboarded';

export default function OnboardingPage() {
    ensureAuth();
    redirectIfOnboarded();

    return (
        <div className='flex items-center justify-center h-screen shadow-[inset_0_0_300px_rgba(0,0,0,0.6)]'>
            <ContainerCard>
                <OnboardingForm />
            </ContainerCard>
            <Snowfall />
        </div>
    );
}
