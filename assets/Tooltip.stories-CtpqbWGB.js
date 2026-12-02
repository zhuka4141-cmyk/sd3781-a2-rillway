import{j as n}from"./jsx-runtime-D_zvdyIk.js";import{within as H,expect as K}from"./index-DH-M5T-F.js";import{r as o}from"./index-kmstmYw1.js";const f=o.forwardRef(function({align:e="top",label:m,className:A,children:F,...q},a){const y=o.useId(),[u,g]=o.useState(!1),D=o.useRef(null),r=o.useCallback(()=>g(!1),[]);o.useEffect(()=>{if(!u)return;const t=C=>{C.key==="Escape"&&r()};return document.addEventListener("keydown",t),()=>document.removeEventListener("keydown",t)},[u,r]);const O=["ds-tooltip",`ds-tooltip--${e}`,A].filter(Boolean).join(" ");return n.jsxs("span",{ref:t=>{D.current=t,typeof a=="function"?a(t):a&&(a.current=t)},className:O,"data-testid":"ds-tooltip",onMouseEnter:()=>g(!0),onMouseLeave:r,onFocus:()=>g(!0),onBlur:r,...q,children:[n.jsx("span",{className:"ds-tooltip__anchor","aria-describedby":m?y:void 0,tabIndex:0,children:F}),m?n.jsx("span",{id:y,role:"tooltip",className:"ds-tooltip__bubble",hidden:!u,children:m}):null]})});f.__docgenInfo={description:"A short hint that appears when you hover over or focus an element.\n\nIf it opened only on `hover`, keyboard users could never see it, so it also opens on `focus`.\nDon't put buttons or links inside. If people need to interact with it, use Toggletip or Popover.",methods:[],displayName:"Tooltip",props:{align:{required:!1,tsType:{name:"union",raw:'"top" | "bottom" | "left" | "right"',elements:[{name:"literal",value:'"top"'},{name:"literal",value:'"bottom"'},{name:"literal",value:'"left"'},{name:"literal",value:'"right"'}]},description:"Figma: Align",defaultValue:{value:'"top"',computed:!1}},label:{required:!1,tsType:{name:"string"},description:"The description shown in the bubble."},children:{required:!1,tsType:{name:"ReactNode"},description:"The element the description belongs to."}},composes:["HTMLAttributes"]};const z={title:"Components/Tooltip",component:f,tags:["autodocs"],parameters:{layout:"centered",docs:{story:{inline:!1,iframeHeight:360}}},args:{label:"Only semantic tokens may be referenced",children:"Token rules",align:"top"},argTypes:{align:{control:"inline-radio",options:["top","bottom","left","right"]},label:{control:"text"}}},i={args:{align:"top"},play:async({canvasElement:d})=>{const e=H(document.body);await K(e.getByTestId("ds-tooltip")).toBeInTheDocument()}},l={args:{align:"bottom"}},c={args:{align:"left"}},p={args:{align:"right"}},s={parameters:{controls:{disable:!0}},render:d=>n.jsx("div",{style:{display:"grid",gap:16},children:["top","bottom","left","right"].map(e=>n.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:n.jsx(f,{...d,align:e})},e))})};var h,v,b;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    align: "top"
  },
  play: async ({
    canvasElement
  }) => {
    // document.body 로 렌더되므로 canvasElement 안에서는 찾을 수 없다.
    const canvas = within(document.body);
    void canvasElement;
    await expect(canvas.getByTestId("ds-tooltip")).toBeInTheDocument();
  }
}`,...(b=(v=i.parameters)==null?void 0:v.docs)==null?void 0:b.source}}};var x,T,E;l.parameters={...l.parameters,docs:{...(x=l.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    align: "bottom"
  }
}`,...(E=(T=l.parameters)==null?void 0:T.docs)==null?void 0:E.source}}};var w,I,j;c.parameters={...c.parameters,docs:{...(w=c.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    align: "left"
  }
}`,...(j=(I=c.parameters)==null?void 0:I.docs)==null?void 0:j.source}}};var k,B,_;p.parameters={...p.parameters,docs:{...(k=p.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    align: "right"
  }
}`,...(_=(B=p.parameters)==null?void 0:B.docs)==null?void 0:_.source}}};var L,R,S,M,N;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
          <Tooltip {...args} align={align} />\r
        </div>)}\r
    </div>
}`,...(S=(R=s.parameters)==null?void 0:R.docs)==null?void 0:S.source},description:{story:"Every Figma variant side by side, to compare with Figma — Align.",...(N=(M=s.parameters)==null?void 0:M.docs)==null?void 0:N.description}}};const G=["Top","Bottom","Left","Right","Matrix"];export{l as Bottom,c as Left,s as Matrix,p as Right,i as Top,G as __namedExportsOrder,z as default};
