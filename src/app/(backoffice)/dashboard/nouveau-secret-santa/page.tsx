import ContainerCard from '@/components/ContainerCard';
import NewSecretSantaForm from '@/components/forms/NewSecretSantaForm';
import Snowfall from '@/components/SnowFall';

export default function NewSecretSanta() {
    return (
        <div className='flex items-center justify-center h-screen shadow-[inset_0_0_300px_rgba(0,0,0,0.6)]'>
            <ContainerCard>
                <NewSecretSantaForm />
            </ContainerCard>
            <Snowfall />
        </div>
    );
}
