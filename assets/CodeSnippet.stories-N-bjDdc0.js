import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{within as X,expect as Y}from"./index-DH-M5T-F.js";import{r as o}from"./index-kmstmYw1.js";import{a as Z}from"./i18n-BX5gp-Y6.js";const x=o.forwardRef(function({type:s="single",wrapText:O=!1,disabled:$=!1,code:z="",collapsedLines:u=15,className:G,children:m,...h},v){const a=Z(),[J,g]=o.useState(""),[y,K]=o.useState(!1),t=z||(typeof m=="string"?m:""),f=t.split(`
`),w=s==="multi"&&f.length>u,P=o.useCallback(async()=>{try{await navigator.clipboard.writeText(t),g(a.copied)}catch{g(a.copyFailed)}window.setTimeout(()=>g(""),3e3)},[t,a]),b=["ds-codesnippet",`ds-codesnippet--${s}`,O&&"ds-codesnippet--wrap",G].filter(Boolean).join(" ");if(s==="inline")return e.jsx("code",{ref:v,className:b,"data-testid":"ds-codesnippet",...h,children:t||m});const Q=w&&!y?f.slice(0,u).join(`
`):t;return e.jsxs("div",{ref:v,className:b,"data-testid":"ds-codesnippet",...h,children:[e.jsx("pre",{className:"ds-codesnippet__pre",children:e.jsx("code",{children:Q})}),e.jsx("button",{type:"button",className:"ds-codesnippet__copy",onClick:P,disabled:$,"aria-label":a.copyCode,children:e.jsxs("svg",{viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":!0,focusable:"false",children:[e.jsx("rect",{x:"5.5",y:"5.5",width:"8",height:"8",rx:"1.5",stroke:"currentColor",strokeWidth:"1.3",fill:"none"}),e.jsx("path",{d:"M10.5 5.5v-2a1.5 1.5 0 0 0-1.5-1.5H3.5A1.5 1.5 0 0 0 2 3.5v5.5a1.5 1.5 0 0 0 1.5 1.5h2",stroke:"currentColor",strokeWidth:"1.3",fill:"none"})]})}),w?e.jsx("button",{type:"button",className:"ds-codesnippet__more",onClick:()=>K(U=>!U),"aria-expanded":y,children:y?a.collapse:a.showMoreLines(f.length-u)}):null,e.jsx("span",{className:"ds-codesnippet__status",role:"status","aria-live":"polite",children:J})]})});x.__docgenInfo={description:'A piece of code to show and copy.\n\nA successful copy is announced **in words** — if only the icon changes, screen reader users can\'t tell whether it was copied.\nThe result is written into an `aria-live="polite"` region.\n`inline` renders only `code`, with no button.',methods:[],displayName:"CodeSnippet",props:{type:{required:!1,tsType:{name:"union",raw:'"single" | "multi" | "inline"',elements:[{name:"literal",value:'"single"'},{name:"literal",value:'"multi"'},{name:"literal",value:'"inline"'}]},description:"Figma: Type",defaultValue:{value:'"single"',computed:!1}},wrapText:{required:!1,tsType:{name:"boolean"},description:"Figma: WrapText",defaultValue:{value:"false",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"Figma: Disabled",defaultValue:{value:"false",computed:!1}},code:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'""',computed:!1}},collapsedLines:{required:!1,tsType:{name:"number"},description:"How many lines to show when a multi snippet is collapsed.",defaultValue:{value:"15",computed:!1}},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["HTMLAttributes"]};const ne={title:"Components/CodeSnippet",component:x,tags:["autodocs"],parameters:{layout:"centered"},args:{code:`--color-primary: var(--color-blue-500);
--color-on-primary: var(--color-gray-50);`,type:"single",disabled:!1,wrapText:!1},argTypes:{type:{control:"inline-radio",options:["single","multi","inline"]},disabled:{control:"boolean"},wrapText:{control:"boolean"}}},i={args:{type:"single"},play:async({canvasElement:r})=>{const s=X(r);await Y(s.getByTestId("ds-codesnippet")).toBeInTheDocument()}},l={args:{type:"multi"}},c={args:{type:"inline"}},p={args:{disabled:!0}},d={args:{wrapText:!0}},n={parameters:{controls:{disable:!0}},render:r=>e.jsx("div",{style:{display:"grid",gap:16},children:["single","multi","inline"].map(s=>e.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:e.jsx(x,{...r,type:s})},s))})};var T,j,S;i.parameters={...i.parameters,docs:{...(T=i.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    type: "single"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-codesnippet")).toBeInTheDocument();
  }
}`,...(S=(j=i.parameters)==null?void 0:j.docs)==null?void 0:S.source}}};var C,_,I;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    type: "multi"
  }
}`,...(I=(_=l.parameters)==null?void 0:_.docs)==null?void 0:I.source}}};var k,E,N;c.parameters={...c.parameters,docs:{...(k=c.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    type: "inline"
  }
}`,...(N=(E=c.parameters)==null?void 0:E.docs)==null?void 0:N.source}}};var M,q,B;p.parameters={...p.parameters,docs:{...(M=p.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...(B=(q=p.parameters)==null?void 0:q.docs)==null?void 0:B.source}}};var F,D,V;d.parameters={...d.parameters,docs:{...(F=d.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    wrapText: true
  }
}`,...(V=(D=d.parameters)==null?void 0:D.docs)==null?void 0:V.source}}};var W,A,H,R,L;n.parameters={...n.parameters,docs:{...(W=n.parameters)==null?void 0:W.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div style={{
    display: "grid",
    gap: 16
  }}>\r
      {(["single", "multi", "inline"] as const).map(type => <div key={type} style={{
      display: "flex",
      gap: 12,
      alignItems: "center"
    }}>\r
          <CodeSnippet {...args} type={type} />\r
        </div>)}\r
    </div>
}`,...(H=(A=n.parameters)==null?void 0:A.docs)==null?void 0:H.source},description:{story:"Every Figma variant side by side, to compare with Figma — Type.",...(L=(R=n.parameters)==null?void 0:R.docs)==null?void 0:L.description}}};const re=["Single","Multi","Inline","Disabled","WrapText","Matrix"];export{p as Disabled,c as Inline,n as Matrix,l as Multi,i as Single,d as WrapText,re as __namedExportsOrder,ne as default};
