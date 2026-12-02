import{j as a}from"./jsx-runtime-D_zvdyIk.js";import{within as ee,expect as ne}from"./index-DH-M5T-F.js";import{r as t}from"./index-kmstmYw1.js";import{a as re}from"./i18n-BX5gp-Y6.js";const x=t.forwardRef(function({size:o="md",align:u="end",flipped:$=!1,items:w=[],label:W,className:G,children:J,...P},m){const Q=re(),T=W??Q.more,k=t.useId(),[i,E]=t.useState(!1),_=t.useRef(null),j=t.useRef(null),h=t.useRef([]),r=w.map((e,n)=>n).filter(e=>{var n;return!((n=w[e])!=null&&n.disabled)}),d=t.useCallback((e=!0)=>{var n;E(!1),e&&((n=j.current)==null||n.focus())},[]),b=e=>{E(!0),window.requestAnimationFrame(()=>{var n;return(n=h.current[e])==null?void 0:n.focus()})};t.useEffect(()=>{if(!i)return;const e=n=>{var s;(s=_.current)!=null&&s.contains(n.target)||d(!1)};return document.addEventListener("mousedown",e),()=>document.removeEventListener("mousedown",e)},[i,d]);const X=e=>{e.key==="ArrowDown"||e.key==="Enter"||e.key===" "?(e.preventDefault(),b(r[0]??0)):e.key==="ArrowUp"&&(e.preventDefault(),b(r[r.length-1]??0))},Y=(e,n)=>{var z;const s=r.indexOf(n);let l;if(e.key==="ArrowDown")l=r[(s+1)%r.length];else if(e.key==="ArrowUp")l=r[(s-1+r.length)%r.length];else if(e.key==="Home")l=r[0];else if(e.key==="End")l=r[r.length-1];else if(e.key==="Escape"||e.key==="Tab"){d();return}l!==void 0&&(e.preventDefault(),(z=h.current[l])==null||z.focus())},Z=["ds-overflowmenu",`ds-overflowmenu--${o}`,`ds-overflowmenu--${u}`,$&&"ds-overflowmenu--flipped",G].filter(Boolean).join(" ");return a.jsxs("div",{ref:e=>{_.current=e,typeof m=="function"?m(e):m&&(m.current=e)},className:Z,"data-testid":"ds-overflowmenu",...P,children:[a.jsx("button",{type:"button",ref:j,className:"ds-overflowmenu__trigger","aria-haspopup":"menu","aria-expanded":i,"aria-controls":k,"aria-label":T,onClick:()=>i?d():b(r[0]??0),onKeyDown:X,children:a.jsxs("svg",{viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":!0,focusable:"false",children:[a.jsx("circle",{cx:"8",cy:"3.5",r:"1.4",fill:"currentColor"}),a.jsx("circle",{cx:"8",cy:"8",r:"1.4",fill:"currentColor"}),a.jsx("circle",{cx:"8",cy:"12.5",r:"1.4",fill:"currentColor"})]})}),a.jsx("div",{id:k,role:"menu","aria-label":T,className:"ds-overflowmenu__list",hidden:!i,children:w.map((e,n)=>a.jsx("button",{type:"button",role:"menuitem",ref:s=>{h.current[n]=s},className:e.danger?"ds-overflowmenu__item ds-overflowmenu__item--danger":"ds-overflowmenu__item",tabIndex:-1,disabled:e.disabled,onClick:()=>{var s;(s=e.onSelect)==null||s.call(e),d()},onKeyDown:s=>Y(s,n),children:e.label},e.id))}),J]})});x.__docgenInfo={description:'A "more actions" menu behind a three-dot button.\n\nInside `role="menu"` you move with the **arrow keys, not Tab** (the WAI-ARIA menu pattern).\nThat is why items have tabIndex -1 and the code moves focus itself.\nThe trigger has `aria-haspopup="menu"` so screen readers announce that it opens a menu.',methods:[],displayName:"OverflowMenu",props:{size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"Figma: Size",defaultValue:{value:'"md"',computed:!1}},align:{required:!1,tsType:{name:"union",raw:'"start" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"end"'}]},description:"Figma: Align",defaultValue:{value:'"end"',computed:!1}},flipped:{required:!1,tsType:{name:"boolean"},description:"Figma: Flipped — opens upward.",defaultValue:{value:"false",computed:!1}},items:{required:!1,tsType:{name:"Array",elements:[{name:"OverflowMenuEntry"}],raw:"OverflowMenuEntry[]"},description:"",defaultValue:{value:"[]",computed:!1}},label:{required:!1,tsType:{name:"string"},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["HTMLAttributes"]};const le={title:"Components/OverflowMenu",component:x,tags:["autodocs"],parameters:{layout:"centered",docs:{story:{inline:!1,iframeHeight:440}}},args:{items:[{id:"regen",label:"Regenerate"},{id:"diff",label:"Compare changes"},{id:"remove",label:"Delete component",danger:!0}],size:"md",align:"start",flipped:!1},argTypes:{size:{control:"inline-radio",options:["sm","md","lg"]},align:{control:"inline-radio",options:["start","end"]},flipped:{control:"boolean"}}},p={args:{size:"sm"},play:async({canvasElement:y})=>{const o=ee(document.body);await ne(o.getByTestId("ds-overflowmenu")).toBeInTheDocument()}},f={args:{size:"md"}},g={args:{size:"lg"}},v={args:{flipped:!0}},c={parameters:{controls:{disable:!0}},render:y=>a.jsx("div",{style:{display:"grid",gap:16},children:["sm","md","lg"].map(o=>a.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:["start","end"].map(u=>a.jsx(x,{...y,size:o,align:u},u))},o))})};var A,I,M;p.parameters={...p.parameters,docs:{...(A=p.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    size: "sm"
  },
  play: async ({
    canvasElement
  }) => {
    // document.body 로 렌더되므로 canvasElement 안에서는 찾을 수 없다.
    const canvas = within(document.body);
    void canvasElement;
    await expect(canvas.getByTestId("ds-overflowmenu")).toBeInTheDocument();
  }
}`,...(M=(I=p.parameters)==null?void 0:I.docs)==null?void 0:M.source}}};var D,S,O;f.parameters={...f.parameters,docs:{...(D=f.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    size: "md"
  }
}`,...(O=(S=f.parameters)==null?void 0:S.docs)==null?void 0:O.source}}};var F,C,R;g.parameters={...g.parameters,docs:{...(F=g.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    size: "lg"
  }
}`,...(R=(C=g.parameters)==null?void 0:C.docs)==null?void 0:R.source}}};var q,B,N;v.parameters={...v.parameters,docs:{...(q=v.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    flipped: true
  }
}`,...(N=(B=v.parameters)==null?void 0:B.docs)==null?void 0:N.source}}};var L,K,V,H,U;c.parameters={...c.parameters,docs:{...(L=c.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
          {(["start", "end"] as const).map(align => <OverflowMenu key={align} {...args} size={size} align={align} />)}\r
        </div>)}\r
    </div>
}`,...(V=(K=c.parameters)==null?void 0:K.docs)==null?void 0:V.source},description:{story:"Every Figma variant side by side, to compare with Figma — Size × Align.",...(U=(H=c.parameters)==null?void 0:H.docs)==null?void 0:U.description}}};const ie=["Sm","Md","Lg","Flipped","Matrix"];export{v as Flipped,g as Lg,c as Matrix,f as Md,p as Sm,ie as __namedExportsOrder,le as default};
