import{j as o}from"./iframe-CRxCz9Y-.js";import{B as h}from"./Button-lUtCPbbw.js";import"./preload-helper-Dp1pzeXC.js";import"./index-C3_XpCS-.js";const v=["Кнопка. Клик, двойной клик, наведение и фокус отдают `value`, `name` и `data`. Снаружи можно поставить фокус, снять его и нажать кнопку.","Для команд в панели: сохранить, отменить, открыть.","Варианты: обычная, нажатая (`pressed`), выключенная (`disabled`). Размер задаётся `width` и `height`. Цвет берётся из `--bb-button-bg` и `--bb-button-color` на самой кнопке или на родителе."].join(`

`),D={component:h,parameters:{docs:{description:{component:v}}}},e={args:{children:"Save"}},r={args:{children:"Save",pressed:!0}},s={args:{children:"Save",disabled:!0}},a={render:()=>o.jsx("div",{style:{"--bb-button-bg":"black","--bb-button-color":"white"},children:o.jsx(h,{children:"Save"})})},w=["Default","Pressed","Disabled","Colored"];var t,n,c;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
  args: {
    children: 'Save'
  }
}`,...(c=(n=e.parameters)==null?void 0:n.docs)==null?void 0:c.source}}};var d,i,p;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    children: 'Save',
    pressed: true
  }
}`,...(p=(i=r.parameters)==null?void 0:i.docs)==null?void 0:p.source}}};var l,u,m;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    children: 'Save',
    disabled: true
  }
}`,...(m=(u=s.parameters)==null?void 0:u.docs)==null?void 0:m.source}}};var b,g,S;a.parameters={...a.parameters,docs:{...(b=a.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => <div style={{
    '--bb-button-bg': 'black',
    '--bb-button-color': 'white'
  } as React.CSSProperties}>
            <Button>Save</Button>
        </div>
}`,...(S=(g=a.parameters)==null?void 0:g.docs)==null?void 0:S.source}}};export{a as Colored,e as Default,s as Disabled,r as Pressed,w as __namedExportsOrder,D as default};
