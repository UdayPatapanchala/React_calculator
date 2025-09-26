import React from 'react'

export function Button({ label, className='', onClick }){
  return <button className={`btn ${className}`} onClick={onClick}>{label}</button>
}
