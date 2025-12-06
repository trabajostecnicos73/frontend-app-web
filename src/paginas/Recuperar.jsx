import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../config/api';

import CardLayout from '../componentes/CardLayout';
import HeaderIcon from '../componentes/HeaderIcon';
import InputField from '../componentes/InputField';
import Button from '../componentes/Button';

import styles from '../estilos/Recuperar.module.css';

export default function Recuperar() {
  const navigate = useNavigate();

  const [step, setStep] = useState('request');
  const [identifier, setIdentifier] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Paso 1: solicitar código
  const requestCode = async () => {
    setLoading(true); setError(''); setSuccess('');
    try {
      const res = await fetch(`${API_URL}/recover/request-code`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: identifier }),
      });

      const data = await res.json();
      if (res.ok) {
        setSuccess(data.message);
        setStep('verify');
      } else {
        setError(data.error || 'No pudimos enviar el código.');
      }
    } catch {
      setError('Error de conexión con el servidor.');
    } finally {
      setLoading(false);
    }
  };

  // Paso 2: verificar código
  const verifyCode = async () => {
    setLoading(true); setError(''); setSuccess('');
    try {
      const res = await fetch(`${API_URL}/recover/verify-code`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: identifier, code }),
      });

      const data = await res.json();
      if (res.ok) {
        setSuccess(data.message);
        setStep('reset');
      } else {
        setError(data.error || 'Código inválido o vencido.');
      }
    } catch {
      setError('Error de conexión con el servidor.');
    } finally {
      setLoading(false);
    }
  };

  // Paso 3: actualizar contraseña
  const resetPassword = async () => {
    setLoading(true); setError(''); setSuccess('');
    try {
      if (password.length < 8) throw new Error('La contraseña debe tener al menos 8 caracteres.');
      if (password !== confirm) throw new Error('Las contraseñas no coinciden.');

      const res = await fetch(`${API_URL}/recover/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: identifier, code, newPassword: password }),
      });

      const data = await res.json();
      if (res.ok) {
        setSuccess(data.message);
        setTimeout(() => navigate('/iniciar-sesion'), 900);
      } else {
        setError(data.error || 'Error al actualizar la contraseña.');
      }
    } catch (e) {
      setError(e.message || 'Error de conexión con el servidor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.screen}>
      <CardLayout>
        <HeaderIcon />
        <h1 className={styles.title}>Recuperar contraseña</h1>

        {error && <p className={styles.msgError}>{error}</p>}
        {success && <p className={styles.msgOk}>{success}</p>}

        {step === 'request' && (
          <div className={styles.form}>
            <InputField
              type="email"
              placeholder="Correo electrónico"
              value={identifier}
              onChange={e => setIdentifier(e.target.value)}
            />
            <Button
              text={loading ? 'Enviando...' : 'Enviar código'}
              onClick={requestCode}
              disabled={loading || !identifier}
              variant="primary"
            />
          </div>
        )}

        {step === 'verify' && (
          <div className={styles.form}>
            <InputField
              type="text"
              placeholder="Código de 6 dígitos"
              value={code}
              onChange={e => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            />
            <Button
              text={loading ? 'Verificando...' : 'Verificar código'}
              onClick={verifyCode}
              disabled={loading || code.length !== 6}
              variant="primary"
            />
            <button
              type="button"
              className={styles.link}
              onClick={() => setStep('request')}
            >
              Reenviar código
            </button>
          </div>
        )}

        {step === 'reset' && (
          <div className={styles.form}>
            <InputField
              type="password"
              placeholder="Nueva contraseña"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            <InputField
              type="password"
              placeholder="Confirmar contraseña"
              value={confirm}
              onChange={e => setConfirm(e.target.value)}
            />
            <Button
              text={loading ? 'Guardando...' : 'Actualizar contraseña'}
              onClick={resetPassword}
              disabled={loading}
              variant="primary"
            />
          </div>
        )}

        <p className={styles.footer}>
          <button
            type="button"
            className={styles.linkInline}
            onClick={() => navigate('/iniciar-sesion')}
          >
            Volver a iniciar sesión
          </button>
        </p>
      </CardLayout>
    </main>
  );
}
