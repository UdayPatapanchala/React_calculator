import React, { useState } from 'react'
import { Button } from './Button'
import { Display } from './Display'

/**
 * A classic 4-function calculator with:
 * - AC, ±, %, ← (backspace)
 * - Operators: ÷ × − +
 * - Decimal support
 * - Keyboard support for digits, operators, Enter, Backspace, Escape
 */
export function Calculator(){
  const [display, setDisplay] = useState('0')
  const [operand, setOperand] = useState(null)       // previous value
  const [operator, setOperator] = useState(null)     // '+', '-', '*', '/'
  const [overwrite, setOverwrite] = useState(false)  // next digit overwrites display

  // ---- helpers ----
  function inputDigit(d){
    setDisplay(curr => {
      if (overwrite || curr === '0') {
        setOverwrite(false)
        return String(d)
      }
      return curr + d
    })
  }

  function inputDot(){
    setDisplay(curr => {
      if (overwrite) { setOverwrite(false); return '0.' }
      if (curr.includes('.')) return curr
      return curr + '.'
    })
  }

  function clearAll(){ setDisplay('0'); setOperand(null); setOperator(null); setOverwrite(false) }
  function backspace(){ setDisplay(curr => curr.length > 1 ? curr.slice(0,-1) : '0') }
  function toggleSign(){ setDisplay(curr => curr === '0' ? '0' : (curr.startsWith('-') ? curr.slice(1) : '-' + curr)) }
  function percent(){ setDisplay(curr => String(parseFloat(curr || '0') / 100)) }

  function chooseOperator(op){
    const current = parseFloat(display)
    if (operand == null){ setOperand(current) }
    else if (!overwrite){
      const result = compute(operand, current, operator)
      setOperand(result)
      setDisplay(String(result))
    }
    setOperator(op)
    setOverwrite(true)
  }

  function equals(){
    if (operator == null || operand == null) return
    const current = parseFloat(display)
    const result = compute(operand, current, operator)
    setDisplay(String(result))
    setOperand(null)
    setOperator(null)
    setOverwrite(true)
  }

  function compute(a,b,op){
    if (op === '+') return a + b
    if (op === '-') return a - b
    if (op === '*') return a * b
    if (op === '/') return b === 0 ? NaN : a / b
    return b
  }

  // keyboard
  React.useEffect(() => {
    function onKey(e){
      if (/^[0-9]$/.test(e.key)) inputDigit(e.key)
      else if (e.key === '.') inputDot()
      else if (e.key === '+') chooseOperator('+')
      else if (e.key === '-') chooseOperator('-')
      else if (e.key === '*') chooseOperator('*')
      else if (e.key === '/' || e.key === '÷') chooseOperator('/')
      else if (e.key === 'Enter' || e.key === '=') equals()
      else if (e.key === 'Backspace') backspace()
      else if (e.key === 'Escape') clearAll()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [display, operand, operator, overwrite])

  const subLine = operand != null && operator ? `${operand} ${symbol(operator)}` : ''

  return (
    <div className="calc">
      <Display main={display} sub={subLine} />
      <div className="grid">
        <Button label="AC" className="acc" onClick={clearAll} />
        <Button label="±" className="acc" onClick={toggleSign} />
        <Button label="%" className="acc" onClick={percent} />
        <Button label="←" className="acc" onClick={backspace} />

        <Button label="7" onClick={()=>inputDigit('7')} />
        <Button label="8" onClick={()=>inputDigit('8')} />
        <Button label="9" onClick={()=>inputDigit('9')} />
        <Button label="÷" className="op" onClick={()=>chooseOperator('/')} />

        <Button label="4" onClick={()=>inputDigit('4')} />
        <Button label="5" onClick={()=>inputDigit('5')} />
        <Button label="6" onClick={()=>inputDigit('6')} />
        <Button label="×" className="op" onClick={()=>chooseOperator('*')} />

        <Button label="1" onClick={()=>inputDigit('1')} />
        <Button label="2" onClick={()=>inputDigit('2')} />
        <Button label="3" onClick={()=>inputDigit('3')} />
        <Button label="−" className="op" onClick={()=>chooseOperator('-')} />

        <Button label="0" className="zero" onClick={()=>inputDigit('0')} />
        <Button label="." onClick={inputDot} />
        <Button label="+" className="op" onClick={()=>chooseOperator('+')} />
        <Button label="=" className="op equal" onClick={equals} />
      </div>
      <div className="footer">Normal Calculator · React + Vite</div>
    </div>
  )
}

function symbol(op){ return op === '/' ? '÷' : op === '*' ? '×' : op === '-' ? '−' : op }
