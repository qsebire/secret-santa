import BorderCardLink from '@/components/BorderCardLink';
import Snowfall from '@/components/SnowFall';

export default function Dashboard() {
    return (
        <div className='flex items-center justify-center h-screen shadow-[inset_0_0_300px_rgba(0,0,0,0.6)]'>
            <BorderCardLink
                label='Créer mon premier Secret santa'
                href='/dashboard/nouveau-secret-santa'
            />
            <Snowfall />
        </div>
    );
}
