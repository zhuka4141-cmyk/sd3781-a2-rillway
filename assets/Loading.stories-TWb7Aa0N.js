import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{within as O,expect as R}from"./index-DH-M5T-F.js";import{r as k}from"./index-kmstmYw1.js";import{a as A}from"./i18n-BX5gp-Y6.js";const l=k.forwardRef(function({size:s="md",overlay:I=!1,label:N,className:L,children:d,...B},E){const F=A(),M=N??F.loading,q=["ds-loading",`ds-loading--${s}`,I&&"ds-loading--overlay",L].filter(Boolean).join(" ");return e.jsx("div",{ref:E,className:q,"data-testid":"ds-loading",role:"status","aria-live":"polite",...B,children:e.jsxs("span",{className:"ds-loading__box",children:[e.jsxs("svg",{className:"ds-loading__spinner",viewBox:"0 0 48 48","aria-hidden":!0,focusable:"false",children:[e.jsx("circle",{className:"ds-loading__track",cx:"24",cy:"24",r:"20"}),e.jsx("circle",{className:"ds-loading__arc",cx:"24",cy:"24",r:"20"})]}),d?e.jsx("span",{className:"ds-loading__text",children:d}):null,e.jsx("span",{className:"ds-loading__sr",children:M})]})})});l.__docgenInfo={description:`A loading indicator (spinner).

It has \`role=status\`, so screen readers read the label. The spinner is only decoration, so it is hidden from them.
For users who have turned on reduced motion, the spinning stops (CSS).`,methods:[],displayName:"Loading",props:{size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"Figma: Size",defaultValue:{value:'"md"',computed:!1}},overlay:{required:!1,tsType:{name:"boolean"},description:"Figma: Overlay — covers the whole screen and shows the spinner in the middle.",defaultValue:{value:"false",computed:!1}},label:{required:!1,tsType:{name:"string"},description:"Text read out by screen readers. It is not shown on screen."},children:{required:!1,tsType:{name:"ReactNode"},description:"Text shown below the spinner."}},composes:["HTMLAttributes"]};const $={title:"Components/Loading",component:l,tags:["autodocs"],parameters:{layout:"centered",docs:{story:{inline:!1,iframeHeight:320}}},args:{label:"Resolving tokens",size:"md",overlay:!1},argTypes:{size:{control:"inline-radio",options:["sm","md","lg"]},label:{control:"text"},overlay:{control:"boolean"}}},n={args:{size:"sm"},play:async({canvasElement:r})=>{const s=O(r);await R(s.getByTestId("ds-loading")).toBeInTheDocument()}},o={args:{size:"md"}},t={args:{size:"lg"}},i={args:{overlay:!0}},a={parameters:{controls:{disable:!0}},render:r=>e.jsx("div",{style:{display:"grid",gap:16},children:["sm","md","lg"].map(s=>e.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:e.jsx(l,{...r,size:s})},s))})};var c,m,p;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    size: "sm"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-loading")).toBeInTheDocument();
  }
}`,...(p=(m=n.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var g,u,y;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    size: "md"
  }
}`,...(y=(u=o.parameters)==null?void 0:u.docs)==null?void 0:y.source}}};var v,x,h;t.parameters={...t.parameters,docs:{...(v=t.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    size: "lg"
  }
}`,...(h=(x=t.parameters)==null?void 0:x.docs)==null?void 0:h.source}}};var f,b,_;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    overlay: true
  }
}`,...(_=(b=i.parameters)==null?void 0:b.docs)==null?void 0:_.source}}};var w,z,T,j,S;a.parameters={...a.parameters,docs:{...(w=a.parameters)==null?void 0:w.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div style={{
    display: "grid",
    gap: 16
  }}>\r
      {(["sm", "md", "lg"] as const).map(size => <div key={size} style={{
      display: "flex",
      gap: 12,
      alignItems: "center"
    }}>\r
          <Loading {...args} size={size} />\r
        </div>)}\r
    </div>
}`,...(T=(z=a.parameters)==null?void 0:z.docs)==null?void 0:T.source},description:{story:"Every Figma variant side by side, to compare with Figma — Size.",...(S=(j=a.parameters)==null?void 0:j.docs)==null?void 0:S.description}}};const G=["Sm","Md","Lg","Overlay","Matrix"];export{t as Lg,a as Matrix,o as Md,i as Overlay,n as Sm,G as __namedExportsOrder,$ as default};
