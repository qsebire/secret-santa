import Button from '@/components/Button';
import Snowfall from '@/components/SnowFall';

export default function Home() {
    return (
        <div className='font-sans flex items-center justify-center min-h-screen p-8 pb-20 gap-16 sm:p-20 shadow-[inset_0_0_300px_rgba(0,0,0,0.6)]'>
            <Snowfall />
            <main className='text-center text-shadow-lg text-shadow-black/25 space-y-8 z-10'>
                <h1 className='font-montserrat font-bold text-[200px] '>
                    <span className='block leading-[0.8]'>Secret</span>{' '}
                    <span className='block leading-[0.8]'>Santa</span>
                </h1>
                <p className='text-white text-2xl max-w-2xl'>
                    Réalisez facilement votre tirage pour votre Secret Santa
                    entre amis ou au sein de votre entreprise.
                </p>
                <Button label='Organiser mon Secret Santa' />
            </main>
            {/* <footer className='row-start-3 flex gap-[24px] flex-wrap items-center justify-center'>
                <a
                    className='flex items-center gap-2 hover:underline hover:underline-offset-4'
                    href='https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app'
                    target='_blank'
                    rel='noopener noreferrer'
                >
                    <Image
                        aria-hidden
                        src='/file.svg'
                        alt='File icon'
                        width={16}
                        height={16}
                    />
                    Learn
                </a>
                <a
                    className='flex items-center gap-2 hover:underline hover:underline-offset-4'
                    href='https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app'
                    target='_blank'
                    rel='noopener noreferrer'
                >
                    <Image
                        aria-hidden
                        src='/window.svg'
                        alt='Window icon'
                        width={16}
                        height={16}
                    />
                    Examples
                </a>
                <a
                    className='flex items-center gap-2 hover:underline hover:underline-offset-4'
                    href='https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app'
                    target='_blank'
                    rel='noopener noreferrer'
                >
                    <Image
                        aria-hidden
                        src='/globe.svg'
                        alt='Globe icon'
                        width={16}
                        height={16}
                    />
                    Go to nextjs.org →
                </a>
            </footer> */}
        </div>
    );
}
