import{j as a}from"./iframe-BMMbdRCa.js";import{B as h}from"./Button-DFfZimUs.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BOZ_65rV.js";const v=["Базовая кнопка библиотеки. На ней построены остальные кнопки и списки выбора.","Обработчики (`onClick`, `onDoubleClick`, `onMouseEnter`, `onFocus` и другие) получают не DOM-событие, а объект с `value`, `name` и `data`, поэтому один обработчик можно повесить на много кнопок. Через `ref` кнопку можно сфокусировать, убрать фокус или нажать из кода. `pressed` показывает нажатое состояние, размер задаётся `width` и `height`, цвета — переменными `--bb-button-bg` и `--bb-button-color`."].join(`

`),C={component:h,parameters:{docs:{description:{component:v}}}},e={args:{children:"Save"}},r={args:{children:"Save",pressed:!0}},s={args:{children:"Save",disabled:!0}},o={render:()=>a.jsx("div",{style:{"--bb-button-bg":"black","--bb-button-color":"white"},children:a.jsx(h,{children:"Save"})})},k=["Default","Pressed","Disabled","Colored"];var t,n,c;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
  args: {
    children: 'Save'
  }
}`,...(c=(n=e.parameters)==null?void 0:n.docs)==null?void 0:c.source}}};var d,i,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    children: 'Save',
    pressed: true
  }
}`,...(u=(i=r.parameters)==null?void 0:i.docs)==null?void 0:u.source}}};var l,p,m;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    children: 'Save',
    disabled: true
  }
}`,...(m=(p=s.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var b,g,S;o.parameters={...o.parameters,docs:{...(b=o.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => <div style={{
    '--bb-button-bg': 'black',
    '--bb-button-color': 'white'
  } as React.CSSProperties}>
            <Button>Save</Button>
        </div>
}`,...(S=(g=o.parameters)==null?void 0:g.docs)==null?void 0:S.source}}};export{o as Colored,e as Default,s as Disabled,r as Pressed,k as __namedExportsOrder,C as default};
