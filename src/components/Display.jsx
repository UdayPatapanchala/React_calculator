import React from 'react'

export function Display({ main, sub }){
  return (
    <div>
      <div className="display">{main}</div>
      {sub ? <div className="sub">{sub}</div> : null}
    </div>
  )
}
