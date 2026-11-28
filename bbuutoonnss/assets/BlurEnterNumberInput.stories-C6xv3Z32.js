import{r as i,j as n}from"./iframe-CRxCz9Y-.js";import{B as c}from"./BlurEnterNumberInput-CWHqknQm.js";import"./preload-helper-Dp1pzeXC.js";import"./index-C3_XpCS-.js";const l=["Число. Пока его печатают, наружу оно не уходит. Наружу уходит по уходу фокуса (`changeOnBlur`), по Enter (`changeOnEnter`) или на каждый символ (`changeOnChange`). `resetOnBlur` возвращает поле к внешнему значению, если подтверждения не было.","Для чисел, которые нельзя применять на каждый символ: размер, координата, шаг.","Варианты: подтверждение по blur, по Enter, сразу при вводе, сброс при уходе фокуса."].join(`

`),h={component:c,args:{value:1,changeOnBlur:!0,changeOnEnter:!0,onChange:()=>{}},parameters:{docs:{description:{component:l}}}},e={render:function(r){const[t,m]=i.useState(r.value);return n.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[n.jsx(c,{...r,value:t,onChange:a=>{typeof a=="number"&&m(a)}}),n.jsx("span",{children:t})]})}},v=["Commit"];var s,o,u;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: function Commit(args) {
    const [value, setValue] = React.useState(args.value);
    return <div style={{
      display: 'flex',
      gap: 8,
      alignItems: 'center'
    }}>
                <BlurEnterNumberInput {...args} value={value} onChange={next => {
        if (typeof next === 'number') setValue(next);
      }} />
                <span>{value}</span>
            </div>;
  }
}`,...(u=(o=e.parameters)==null?void 0:o.docs)==null?void 0:u.source}}};export{e as Commit,v as __namedExportsOrder,h as default};
