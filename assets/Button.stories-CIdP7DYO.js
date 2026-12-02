import{j as p}from"./jsx-runtime-D_zvdyIk.js";import{within as H,userEvent as M,expect as P,fn as A}from"./index-DH-M5T-F.js";import{B as j}from"./Button-CHBSSkvd.js";import"./index-kmstmYw1.js";const F="https://www.figma.com/design/SAMPLEKEY123/?node-id=0-4856",U={title:"Components/Button",component:j,tags:["autodocs"],parameters:{layout:"centered",design:{type:"figma",url:F},docs:{description:{component:"A button that runs the main action. Use only one Primary button per screen."}}},args:{variant:"primary",size:"m",hasIcon:!1,children:"Button",onClick:A()},argTypes:{variant:{control:"inline-radio",options:["primary","secondary","outline","tertiary"]},size:{control:"inline-radio",options:["l","m","s"]},hasIcon:{control:"boolean"},children:{control:"text"}}},n={args:{variant:"primary"},play:async({args:c,canvasElement:r})=>{const e=H(r);await M.click(e.getByTestId("ds-button")),await P(c.onClick).toHaveBeenCalledTimes(1)}},s={args:{variant:"secondary"}},t={args:{variant:"outline"}},o={args:{variant:"tertiary"}},i={args:{hasIcon:!0}},a={parameters:{controls:{disable:!0}},render:c=>p.jsx("div",{style:{display:"grid",gap:16},children:["primary","secondary","outline","tertiary"].map(r=>p.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:["l","m","s"].map(e=>p.jsx(j,{...c,variant:r,size:e},e))},r))})};var m,d,l;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    variant: "primary"
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-button"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  }
}`,...(l=(d=n.parameters)==null?void 0:d.docs)==null?void 0:l.source}}};var y,u,g;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    variant: "secondary"
  }
}`,...(g=(u=s.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var v,x,h;t.parameters={...t.parameters,docs:{...(v=t.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    variant: "outline"
  }
}`,...(h=(x=t.parameters)==null?void 0:x.docs)==null?void 0:h.source}}};var f,I,w;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    variant: "tertiary"
  }
}`,...(w=(I=o.parameters)==null?void 0:I.docs)==null?void 0:w.source}}};var E,S,B;i.parameters={...i.parameters,docs:{...(E=i.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    hasIcon: true
  }
}`,...(B=(S=i.parameters)==null?void 0:S.docs)==null?void 0:B.source}}};var b,T,k,z,C;a.parameters={...a.parameters,docs:{...(b=a.parameters)==null?void 0:b.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div style={{
    display: "grid",
    gap: 16
  }}>\r
      {(["primary", "secondary", "outline", "tertiary"] as const).map(variant => <div key={variant} style={{
      display: "flex",
      gap: 12,
      alignItems: "center"
    }}>\r
          {(["l", "m", "s"] as const).map(size => <Button key={size} {...args} variant={variant} size={size} />)}\r
        </div>)}\r
    </div>
}`,...(k=(T=a.parameters)==null?void 0:T.docs)==null?void 0:k.source},description:{story:"Every Figma variant side by side, to compare with Figma — Type × Size.",...(C=(z=a.parameters)==null?void 0:z.docs)==null?void 0:C.description}}};const G=["Primary","Secondary","Outline","Tertiary","HasIcon","Matrix"];export{i as HasIcon,a as Matrix,t as Outline,n as Primary,s as Secondary,o as Tertiary,G as __namedExportsOrder,U as default};
