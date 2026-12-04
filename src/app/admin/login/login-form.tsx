'use client';

import { useActionState } from 'react';
import { signIn, type FormState } from '@/app/admin/actions';
import { Field, FormMessage, inputCls, SubmitButton } from '@/components/admin/ui';

export function LoginForm() {
  const [state, action] = useActionState<FormState, FormData>(signIn, null);
  return (
    <form action={action} className="space-y-4">
      <Field label="Correo">
        <input name="email" type="email" required autoComplete="email" className={inputCls} />
      </Field>
      <Field label="Contraseña">
        <input name="password" type="password" required autoComplete="current-password" className={inputCls} />
      </Field>
      <FormMessage state={state} />
      <SubmitButton className="w-full">Entrar</SubmitButton>
    </form>
  );
}
