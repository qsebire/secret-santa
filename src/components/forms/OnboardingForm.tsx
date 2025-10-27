'use client';

import { useUser } from '@stackframe/stack';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import InputField from './elements/InputField';
import Button from '../Button';

export default function OnboardingForm() {
    const user = useUser();
    const router = useRouter();
    const [name, setName] = useState('');

    return (
        <div className='flex flex-col justify-between h-full'>
            <div />
            <InputField
                label="Comment doit-on t'appeler ?"
                description='Ce prénom sera utilisé pour tes futurs Secret Santa.'
                placeholder='Jhon'
                type='text'
                value={name}
                onChange={(e) => setName(e.target.value)}
                className='text-center'
            />
            <Button
                label='Finir mon inscription'
                size='lg'
                variant='red'
                onClick={async () => {
                    // user already verified on the page
                    await user?.update({
                        displayName: name,
                        clientMetadata: {
                            onboarded: true,
                        },
                    });
                    router.push('/dashboard');
                }}
            />
        </div>
    );
}
