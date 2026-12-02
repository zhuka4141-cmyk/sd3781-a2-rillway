import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{within as $,expect as z}from"./index-DH-M5T-F.js";import{r as o}from"./index-kmstmYw1.js";import{a as G}from"./i18n-BX5gp-Y6.js";const f=o.forwardRef(function({align:n="bottom",label:F,className:W,children:H,...O},i){const P=G(),K=F??P.help,h=o.useId(),[s,v]=o.useState(!1),y=o.useRef(null),b=o.useRef(null),g=o.useCallback(()=>v(!1),[]);o.useEffect(()=>{if(!s)return;const t=u=>{var a;u.key==="Escape"&&(g(),(a=b.current)==null||a.focus())},x=u=>{var a;(a=y.current)!=null&&a.contains(u.target)||g()};return document.addEventListener("keydown",t),document.addEventListener("mousedown",x),()=>{document.removeEventListener("keydown",t),document.removeEventListener("mousedown",x)}},[s,g]);const V=["ds-toggletip",`ds-toggletip--${n}`,W].filter(Boolean).join(" ");return e.jsxs("div",{ref:t=>{y.current=t,typeof i=="function"?i(t):i&&(i.current=t)},className:V,"data-testid":"ds-toggletip",...O,children:[e.jsx("button",{type:"button",ref:b,className:"ds-toggletip__trigger","aria-expanded":s,"aria-controls":h,"aria-label":K,onClick:()=>v(t=>!t),children:e.jsxs("svg",{viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":!0,focusable:"false",children:[e.jsx("circle",{cx:"8",cy:"8",r:"6.5",stroke:"currentColor",strokeWidth:"1.3",fill:"none"}),e.jsx("path",{d:"M8 7.2v3.4M8 5.2v.6",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})}),e.jsx("div",{id:h,className:"ds-toggletip__panel",role:"status","aria-live":"polite",hidden:!s,children:s?H:null})]})});f.__docgenInfo={description:`A small help bubble that opens when you click an info button.

Sits between Tooltip and Popover. It **opens on click** and can hold links, but unlike Popover it
does not move focus inside — instead it reads the content aloud through \`aria-live\`.
This is the toggletip approach WAI-ARIA recommends.`,methods:[],displayName:"Toggletip",props:{align:{required:!1,tsType:{name:"union",raw:'"top" | "bottom" | "left" | "right"',elements:[{name:"literal",value:'"top"'},{name:"literal",value:'"bottom"'},{name:"literal",value:'"left"'},{name:"literal",value:'"right"'}]},description:"Figma: Align",defaultValue:{value:'"bottom"',computed:!1}},label:{required:!1,tsType:{name:"string"},description:"Name for the trigger button. The button shows only an icon, so it must have one."},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["HTMLAttributes"]};const Y={title:"Components/Toggletip",component:f,tags:["autodocs"],parameters:{layout:"centered",docs:{story:{inline:!1,iframeHeight:360}}},args:{label:"About token tiers",children:"Components may reference only semantic and layout tokens.",align:"top"},argTypes:{align:{control:"inline-radio",options:["top","bottom","left","right"]}}},l={args:{align:"top"},play:async({canvasElement:m})=>{const n=$(document.body);await z(n.getByTestId("ds-toggletip")).toBeInTheDocument()}},c={args:{align:"bottom"}},d={args:{align:"left"}},p={args:{align:"right"}},r={parameters:{controls:{disable:!0}},render:m=>e.jsx("div",{style:{display:"grid",gap:16},children:["top","bottom","left","right"].map(n=>e.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:e.jsx(f,{...m,align:n})},n))})};var T,k,w;l.parameters={...l.parameters,docs:{...(T=l.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    align: "top"
  },
  play: async ({
    canvasElement
  }) => {
    // document.body 로 렌더되므로 canvasElement 안에서는 찾을 수 없다.
    const canvas = within(document.body);
    void canvasElement;
    await expect(canvas.getByTestId("ds-toggletip")).toBeInTheDocument();
  }
}`,...(w=(k=l.parameters)==null?void 0:k.docs)==null?void 0:w.source}}};var E,j,I;c.parameters={...c.parameters,docs:{...(E=c.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    align: "bottom"
  }
}`,...(I=(j=c.parameters)==null?void 0:j.docs)==null?void 0:I.source}}};var A,B,L;d.parameters={...d.parameters,docs:{...(A=d.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    align: "left"
  }
}`,...(L=(B=d.parameters)==null?void 0:B.docs)==null?void 0:L.source}}};var R,_,S;p.parameters={...p.parameters,docs:{...(R=p.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    align: "right"
  }
}`,...(S=(_=p.parameters)==null?void 0:_.docs)==null?void 0:S.source}}};var C,N,M,q,D;r.parameters={...r.parameters,docs:{...(C=r.parameters)==null?void 0:C.docs,source:{originalSource:`{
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
          <Toggletip {...args} align={align} />\r
        </div>)}\r
    </div>
}`,...(M=(N=r.parameters)==null?void 0:N.docs)==null?void 0:M.source},description:{story:"Every Figma variant side by side, to compare with Figma — Align.",...(D=(q=r.parameters)==null?void 0:q.docs)==null?void 0:D.description}}};const Z=["Top","Bottom","Left","Right","Matrix"];export{c as Bottom,d as Left,r as Matrix,p as Right,l as Top,Z as __namedExportsOrder,Y as default};
