import{j as o}from"./jsx-runtime-D_zvdyIk.js";import{within as j,expect as w}from"./index-DH-M5T-F.js";import{L as S}from"./Link-BxBIip9o.js";import"./index-kmstmYw1.js";import"./i18n-BX5gp-Y6.js";const _={title:"Components/Link",component:S,tags:["autodocs"],parameters:{layout:"centered"},args:{href:"#",children:"Learn more about token tiers",variant:"default",size:"md",disabled:!1,external:!1},argTypes:{variant:{control:"inline-radio",options:["default","inline"]},size:{control:"inline-radio",options:["sm","md"]},disabled:{control:"boolean"},external:{control:"boolean"}}},r={args:{variant:"default"},play:async({canvasElement:i})=>{const a=j(i);await w(a.getByTestId("ds-link")).toBeInTheDocument()}},n={args:{variant:"inline"}},s={args:{disabled:!0}},t={args:{external:!0}},e={parameters:{controls:{disable:!0}},render:i=>o.jsx("div",{style:{display:"grid",gap:16},children:["default","inline"].map(a=>o.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:["sm","md"].map(c=>o.jsx(S,{...i,variant:a,size:c},c))},a))})};var d,l,m;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    variant: "default"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-link")).toBeInTheDocument();
  }
}`,...(m=(l=r.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};var p,u,g;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    variant: "inline"
  }
}`,...(g=(u=n.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var v,y,x;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...(x=(y=s.parameters)==null?void 0:y.docs)==null?void 0:x.source}}};var f,b,h;t.parameters={...t.parameters,docs:{...(f=t.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    external: true
  }
}`,...(h=(b=t.parameters)==null?void 0:b.docs)==null?void 0:h.source}}};var k,I,E,z,D;e.parameters={...e.parameters,docs:{...(k=e.parameters)==null?void 0:k.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div style={{
    display: "grid",
    gap: 16
  }}>\r
      {(["default", "inline"] as const).map(variant => <div key={variant} style={{
      display: "flex",
      gap: 12,
      alignItems: "center"
    }}>\r
          {(["sm", "md"] as const).map(size => <Link key={size} {...args} variant={variant} size={size} />)}\r
        </div>)}\r
    </div>
}`,...(E=(I=e.parameters)==null?void 0:I.docs)==null?void 0:E.source},description:{story:"Every Figma variant side by side, to compare with Figma — Variant × Size.",...(D=(z=e.parameters)==null?void 0:z.docs)==null?void 0:D.description}}};const C=["Default","Inline","Disabled","External","Matrix"];export{r as Default,s as Disabled,t as External,n as Inline,e as Matrix,C as __namedExportsOrder,_ as default};
