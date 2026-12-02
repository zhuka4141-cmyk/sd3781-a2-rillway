import{j as c}from"./jsx-runtime-D_zvdyIk.js";import{within as F,expect as L}from"./index-DH-M5T-F.js";import{P as D}from"./Popover-CQKzLwYi.js";import"./index-kmstmYw1.js";import"./i18n-BX5gp-Y6.js";const z={title:"Components/Popover",component:D,tags:["autodocs"],parameters:{layout:"centered",docs:{story:{inline:!1,iframeHeight:360}}},args:{trigger:"Token info",children:"This value was inferred. Reason: highest contrast against primary (4.6:1).",align:"top",caret:!1},argTypes:{align:{control:"inline-radio",options:["top","bottom","left","right"]},caret:{control:"boolean"},open:{control:"boolean"}}},a={args:{align:"top"},play:async({canvasElement:p})=>{const r=F(document.body);await L(r.getByTestId("ds-popover")).toBeInTheDocument()}},t={args:{align:"bottom"}},s={args:{align:"left"}},o={args:{align:"right"}},n={args:{caret:!0}},i={args:{defaultOpen:!0}},e={parameters:{controls:{disable:!0}},render:p=>c.jsx("div",{style:{display:"grid",gap:16},children:["top","bottom","left","right"].map(r=>c.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:c.jsx(D,{...p,align:r})},r))})};var m,d,l;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    align: "top"
  },
  play: async ({
    canvasElement
  }) => {
    // document.body 로 렌더되므로 canvasElement 안에서는 찾을 수 없다.
    const canvas = within(document.body);
    void canvasElement;
    await expect(canvas.getByTestId("ds-popover")).toBeInTheDocument();
  }
}`,...(l=(d=a.parameters)==null?void 0:d.docs)==null?void 0:l.source}}};var g,u,y;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    align: "bottom"
  }
}`,...(y=(u=t.parameters)==null?void 0:u.docs)==null?void 0:y.source}}};var v,f,h;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    align: "left"
  }
}`,...(h=(f=s.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};var x,b,T;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    align: "right"
  }
}`,...(T=(b=o.parameters)==null?void 0:b.docs)==null?void 0:T.source}}};var E,S,w;n.parameters={...n.parameters,docs:{...(E=n.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    caret: true
  }
}`,...(w=(S=n.parameters)==null?void 0:S.docs)==null?void 0:w.source}}};var B,I,j;i.parameters={...i.parameters,docs:{...(B=i.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...(j=(I=i.parameters)==null?void 0:I.docs)==null?void 0:j.source}}};var O,P,R,C,k;e.parameters={...e.parameters,docs:{...(O=e.parameters)==null?void 0:O.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div style={{
    display: "grid",
    gap: 16
  }}>\r
      {(["top", "bottom", "left", "right"] as const).map(align => <div key={align} style={{
      display: "flex",
      gap: 12,
      alignItems: "center"
    }}>\r
          <Popover {...args} align={align} />\r
        </div>)}\r
    </div>
}`,...(R=(P=e.parameters)==null?void 0:P.docs)==null?void 0:R.source},description:{story:"Every Figma variant side by side, to compare with Figma — Align.",...(k=(C=e.parameters)==null?void 0:C.docs)==null?void 0:k.description}}};const G=["Top","Bottom","Left","Right","Caret","Open","Matrix"];export{t as Bottom,n as Caret,s as Left,e as Matrix,i as Open,o as Right,a as Top,G as __namedExportsOrder,z as default};
