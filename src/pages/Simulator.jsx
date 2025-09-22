import React, { useState } from 'react'

function onlyDigits(str){ return str.replace(/\D/g,'') }
function formatThousands(n){
  if(n===''||n===null) return ''
  const digits = onlyDigits(String(n))
  if(!digits) return ''
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g,'.')
}
function parseFormatted(str){ return Number(onlyDigits(String(str))||0) }

function Info({text}){
  const [open,setOpen]=useState(false)
  return (
    <span className="info-inline">
      <button type="button" className="info-btn" onClick={()=>setOpen(!open)}>!</button>
      {open && <div className="info-bubble">{text}</div>}
    </span>
  )
}

export default function Simulator(){
  const [valor, setValor] = useState('')
  const [entrada, setEntrada] = useState('')
  const [salario, setSalario] = useState('')
  const [taxa, setTaxa] = useState(15)
  const [anos, setAnos] = useState('')
  const [resultado, setResultado] = useState(null)

  const handle = (setter) => (e) => setter(formatThousands(e.target.value))

  const simular = ()=>{
    const v = parseFormatted(valor)
    const en = parseFormatted(entrada)
    const sal = parseFormatted(salario)
    const principal = Math.max(0, v - en)
    const anosNum = anos? Number(anos) : 20
    const n = anosNum * 12
    const i = (Number(taxa)||0)/100/12
    let parcela = 0
    if(n>0){
      if(i===0) parcela = principal / n
      else{
        const f = Math.pow(1+i, n)
        parcela = principal * (i * f) / (f - 1)
      }
    }
    const pctSal = sal? (parcela / sal) * 100 : null
    const viavel = pctSal !== null ? (pctSal <= 30) : null
    setResultado({ principal, parcela, pctSal, viavel })
  }

  const fmt = (v)=> (v===null||v===undefined) ? '—' : new Intl.NumberFormat('pt-AO').format(Math.round(v)) + ' Kz'

  return (
    <div className="page">
      <h2>Simulador</h2>
      <p className="muted">Campos formatam automaticamente com pontos enquanto digita.</p>

      <div className="grid">
        <label>Valor do imóvel <Info text="Preço total do imóvel (Kz)"/></label>
        <input value={valor} onChange={handle(setValor)} inputMode="numeric" placeholder="Ex: 10.000.000" />

        <label>Entrada <Info text="Valor de entrada (Kz)"/></label>
        <input value={entrada} onChange={handle(setEntrada)} inputMode="numeric" placeholder="Ex: 1.500.000" />

        <label>Salário mensal <Info text="Teu rendimento mensal líquido (Kz)"/></label>
        <input value={salario} onChange={handle(setSalario)} inputMode="numeric" placeholder="Ex: 500.000" />

        <label>Taxa anual (%) <Info text="Taxa anual do banco"/></label>
        <input value={taxa} onChange={(e)=>setTaxa(e.target.value)} inputMode="numeric" />

        <label>Prazo anos <Info text="Prazo desejado em anos (opcional)"/></label>
        <input value={anos} onChange={(e)=>setAnos(e.target.value.replace(/\D/g,''))} inputMode="numeric" />

        <div className="full"><button className="btn" onClick={simular}>Simular</button></div>
      </div>

      <div className="results">
        <div className="result-card"><div>Valor financiado</div><div className="big">{resultado? fmt(resultado.principal): '—'}</div></div>
        <div className="result-card"><div>Prestação mensal</div><div className="big">{resultado? fmt(resultado.parcela): '—'}</div></div>
        <div className="result-card"><div>% do salário</div><div className="big">{resultado? (resultado.pctSal!==null? Math.round(resultado.pctSal)+'%':'—') : '—'}</div></div>
        <div className="result-card"><div>Viabilidade</div><div className={"big "+(resultado? (resultado.viavel? 'ok':'no') : '')}>{resultado? (resultado.viavel===null? '—' : (resultado.viavel? '✅ Viável':'⚠️ Não viável')): '—'}</div></div>
      </div>
    </div>
  )
}
