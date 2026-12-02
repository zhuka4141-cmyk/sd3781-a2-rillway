import{j as r}from"./jsx-runtime-D_zvdyIk.js";import{within as C,userEvent as b,expect as z,fn as T}from"./index-DH-M5T-F.js";import{I as j}from"./IconButton-MBhaTUax.js";import"./index-kmstmYw1.js";const H={title:"Components/IconButton",component:j,tags:["autodocs"],parameters:{layout:"centered"},args:{label:"Add",icon:r.jsx("svg",{viewBox:"0 0 16 16",fill:"none",children:r.jsx("path",{d:"M8 3v10M3 8h10",stroke:"currentColor",strokeWidth:1.6,strokeLinecap:"round"})}),variant:"primary",size:"md",onClick:T()},argTypes:{variant:{control:"inline-radio",options:["primary","secondary","ghost","danger"]},size:{control:"inline-radio",options:["sm","md","lg"]},icon:{control:!1}}},n={args:{variant:"primary"},play:async({args:c,canvasElement:e})=>{const s=C(e);await b.click(s.getByTestId("ds-iconbutton")),await z(c.onClick).toHaveBeenCalledTimes(1)}},t={args:{variant:"secondary"}},o={args:{variant:"ghost"}},i={args:{variant:"danger"}},a={parameters:{controls:{disable:!0}},render:c=>r.jsx("div",{style:{display:"grid",gap:16},children:["primary","secondary","ghost","danger"].map(e=>r.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:["sm","md","lg"].map(s=>r.jsx(j,{...c,variant:e,size:s},s))},e))})};var d,m,p;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    variant: "primary"
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-iconbutton"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  }
}`,...(p=(m=n.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var l,g,y;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    variant: "secondary"
  }
}`,...(y=(g=t.parameters)==null?void 0:g.docs)==null?void 0:y.source}}};var v,u,x;o.parameters={...o.parameters,docs:{...(v=o.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    variant: "ghost"
  }
}`,...(x=(u=o.parameters)==null?void 0:u.docs)==null?void 0:x.source}}};var h,f,k;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    variant: "danger"
  }
}`,...(k=(f=i.parameters)==null?void 0:f.docs)==null?void 0:k.source}}};var w,B,E,I,S;a.parameters={...a.parameters,docs:{...(w=a.parameters)==null?void 0:w.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div style={{
    display: "grid",
    gap: 16
  }}>\r
      {(["primary", "secondary", "ghost", "danger"] as const).map(variant => <div key={variant} style={{
      display: "flex",
      gap: 12,
      alignItems: "center"
    }}>\r
          {(["sm", "md", "lg"] as const).map(size => <IconButton key={size} {...args} variant={variant} size={size} />)}\r
        </div>)}\r
    </div>
}`,...(E=(B=a.parameters)==null?void 0:B.docs)==null?void 0:E.source},description:{story:"Every Figma variant side by side, to compare with Figma — Variant × Size.",...(S=(I=a.parameters)==null?void 0:I.docs)==null?void 0:S.description}}};const P=["Primary","Secondary","Ghost","Danger","Matrix"];export{i as Danger,o as Ghost,a as Matrix,n as Primary,t as Secondary,P as __namedExportsOrder,H as default};
