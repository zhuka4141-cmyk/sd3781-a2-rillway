import{j as a}from"./jsx-runtime-D_zvdyIk.js";import{within as V,expect as F}from"./index-DH-M5T-F.js";import{r as M}from"./index-kmstmYw1.js";const l=M.forwardRef(function({variant:e="text",animated:_=!1,lines:j=1,className:N,children:L,...A},E){const q=["ds-skeleton",`ds-skeleton--${e}`,_&&"ds-skeleton--animated",N].filter(Boolean).join(" ");return a.jsx("div",{ref:E,className:q,"data-testid":"ds-skeleton","aria-hidden":!0,...A,children:e==="text"?Array.from({length:Math.max(1,j)},(R,B)=>a.jsx("span",{className:"ds-skeleton__line"},B)):a.jsx("span",{className:"ds-skeleton__block"})})});l.__docgenInfo={description:'Loading placeholder.\n\nThe skeleton itself carries no meaning, so it is `aria-hidden`. To announce "loading", put\n`aria-busy` on the surrounding area or use Loading. Override the size with style/className.',methods:[],displayName:"Skeleton",props:{variant:{required:!1,tsType:{name:"union",raw:'"text" | "placeholder" | "icon"',elements:[{name:"literal",value:'"text"'},{name:"literal",value:'"placeholder"'},{name:"literal",value:'"icon"'}]},description:"Figma: Variant — text (lines of text) · placeholder (space for an image or card) · icon (small square)",defaultValue:{value:'"text"',computed:!1}},animated:{required:!1,tsType:{name:"boolean"},description:`Figma: Animated — a moving shimmer effect. It stops when the user's "reduce motion" setting is on.`,defaultValue:{value:"false",computed:!1}},lines:{required:!1,tsType:{name:"number"},description:"Number of lines when the variant is text. The last line is drawn shorter.",defaultValue:{value:"1",computed:!1}},children:{required:!1,tsType:{name:"ReactNode"},description:"A skeleton never shows content. Children are accepted but ignored."}},composes:["HTMLAttributes"]};const P={title:"Components/Skeleton",component:l,tags:["autodocs"],parameters:{layout:"centered"},args:{lines:3,variant:"text",animated:!1},argTypes:{variant:{control:"inline-radio",options:["text","placeholder","icon"]},animated:{control:"boolean"}}},r={args:{variant:"text"},play:async({canvasElement:n})=>{const e=V(n);await F(e.getByTestId("ds-skeleton")).toBeInTheDocument()}},s={args:{variant:"placeholder"}},o={args:{variant:"icon"}},i={args:{animated:!0}},t={parameters:{controls:{disable:!0}},render:n=>a.jsx("div",{style:{display:"grid",gap:16},children:["text","placeholder","icon"].map(e=>a.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:a.jsx(l,{...n,variant:e})},e))})};var c,d,m;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    variant: "text"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-skeleton")).toBeInTheDocument();
  }
}`,...(m=(d=r.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};var p,u,g;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    variant: "placeholder"
  }
}`,...(g=(u=s.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var h,v,x;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    variant: "icon"
  }
}`,...(x=(v=o.parameters)==null?void 0:v.docs)==null?void 0:x.source}}};var f,y,k;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    animated: true
  }
}`,...(k=(y=i.parameters)==null?void 0:y.docs)==null?void 0:k.source}}};var T,w,b,I,S;t.parameters={...t.parameters,docs:{...(T=t.parameters)==null?void 0:T.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div style={{
    display: "grid",
    gap: 16
  }}>\r
      {(["text", "placeholder", "icon"] as const).map(variant => <div key={variant} style={{
      display: "flex",
      gap: 12,
      alignItems: "center"
    }}>\r
          <Skeleton {...args} variant={variant} />\r
        </div>)}\r
    </div>
}`,...(b=(w=t.parameters)==null?void 0:w.docs)==null?void 0:b.source},description:{story:"Every Figma variant side by side, to compare with Figma — Variant.",...(S=(I=t.parameters)==null?void 0:I.docs)==null?void 0:S.description}}};const z=["Text","Placeholder","Icon","Animated","Matrix"];export{i as Animated,o as Icon,t as Matrix,s as Placeholder,r as Text,z as __namedExportsOrder,P as default};
