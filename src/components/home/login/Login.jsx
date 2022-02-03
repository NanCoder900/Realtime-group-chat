import React from 'react';
import Form from './form';

export default function Login({type}) {
  return (
	  <div className="login">
		<Form type={type} />
	  </div>
  );
}
