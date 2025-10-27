'use client';

import { useUser } from '@stackframe/stack';
import { useState } from 'react';
import InputField from './elements/InputField';
import Button from '../Button';

export default function NewSecretSantaForm() {
    const user = useUser();
    const [eventName, setEventName] = useState(
        'Secret Santa de ' + user?.displayName
    );

    return (
        <div className='flex flex-col justify-between h-full'>
            <div />
            <InputField
                label='Quel est le nom de ton événement ?'
                placeholder='Secret Santa'
                type='text'
                value={eventName}
                onChange={(e) => setEventName(e.target.value)}
                className='text-center'
            />
            <Button
                label='Finir mon inscription'
                size='lg'
                variant='red'
                onClick={async () => {}}
            />
        </div>
    );
}
