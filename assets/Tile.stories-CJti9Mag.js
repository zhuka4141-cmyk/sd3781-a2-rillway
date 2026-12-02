import{j as a}from"./jsx-runtime-D_zvdyIk.js";import{within as te,expect as re}from"./index-DH-M5T-F.js";import{r as m}from"./index-kmstmYw1.js";const j=m.forwardRef(function({variant:e="base",disabled:s=!1,selected:S,defaultSelected:X=!1,onSelectedChange:y,href:w,details:Y,defaultExpanded:Z=!1,className:K,children:i,onClick:r,onKeyDown:o,...c},d){const _=m.useId(),[ee,ae]=m.useState(X),[k,se]=m.useState(Z),p=S??ee,u=["ds-tile",`ds-tile--${e}`,s&&"ds-tile--disabled",p&&"ds-tile--selected",e==="expandable"&&k&&"ds-tile--expanded",K].filter(Boolean).join(" ");if(e==="clickable"&&w&&!s)return a.jsx("a",{ref:d,href:w,className:u,"data-testid":"ds-tile",onClick:r,...c,children:i});if(e==="clickable"||e==="selectable"){const T=t=>{s||(e==="selectable"&&(S===void 0&&ae(!p),y==null||y(!p)),r==null||r(t))};return a.jsxs("div",{ref:d,className:u,"data-testid":"ds-tile",role:e==="selectable"?"checkbox":"button","aria-checked":e==="selectable"?p:void 0,"aria-disabled":s||void 0,tabIndex:s?-1:0,onClick:T,onKeyDown:t=>{o==null||o(t),!t.defaultPrevented&&(t.key===" "||t.key==="Enter"&&e==="clickable")&&(t.preventDefault(),t.currentTarget.click())},...c,children:[e==="selectable"?a.jsx("span",{className:"ds-tile__check","aria-hidden":!0,children:a.jsx("svg",{viewBox:"0 0 16 16",width:"12",height:"12",focusable:"false",children:a.jsx("path",{d:"M3.5 8.5l3 3 6-7",stroke:"currentColor",strokeWidth:"1.8",fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})})}):null,i]})}return e==="expandable"?a.jsxs("div",{ref:d,className:u,"data-testid":"ds-tile","aria-disabled":s||void 0,...c,children:[a.jsxs("button",{type:"button",className:"ds-tile__summary","aria-expanded":k,"aria-controls":_,disabled:s,onClick:()=>se(T=>!T),children:[a.jsx("span",{className:"ds-tile__title",children:i}),a.jsx("svg",{className:"ds-tile__chevron",viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":!0,focusable:"false",children:a.jsx("path",{d:"M4 6l4 4 4-4",stroke:"currentColor",strokeWidth:"1.5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})})]}),a.jsx("div",{id:_,className:"ds-tile__details",hidden:!k,children:Y})]}):a.jsx("div",{ref:d,className:u,"data-testid":"ds-tile","aria-disabled":s||void 0,onClick:r,onKeyDown:o,...c,children:i})});j.__docgenInfo={description:`Tile — a surface that holds content. Each variant behaves differently.

  base        plain surface
  clickable   the whole tile is one link/button (\`<a>\` if href is set, otherwise role=button)
  selectable  role=checkbox — click to select; Space also toggles it
  expandable  a title button (aria-expanded) opens the details`,methods:[],displayName:"Tile",props:{variant:{required:!1,tsType:{name:"union",raw:'"base" | "clickable" | "selectable" | "expandable"',elements:[{name:"literal",value:'"base"'},{name:"literal",value:'"clickable"'},{name:"literal",value:'"selectable"'},{name:"literal",value:'"expandable"'}]},description:"Figma: Variant",defaultValue:{value:'"base"',computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"Figma: Disabled",defaultValue:{value:"false",computed:!1}},selected:{required:!1,tsType:{name:"boolean"},description:"Figma: Selected — whether a selectable tile is selected (controlled)."},defaultSelected:{required:!1,tsType:{name:"boolean"},description:"Whether a selectable tile starts out selected (uncontrolled).",defaultValue:{value:"false",computed:!1}},onSelectedChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(selected: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"selected"}],return:{name:"void"}}},description:""},href:{required:!1,tsType:{name:"string"},description:"Set this when a clickable tile goes to another page. If set, the tile is drawn as an `<a>` link."},details:{required:!1,tsType:{name:"ReactNode"},description:"Content shown when an expandable tile is opened."},defaultExpanded:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["HTMLAttributes"]};const oe={title:"Components/Tile",component:j,tags:["autodocs"],parameters:{layout:"centered"},args:{children:"16 semantic tokens",details:"Role tokens that point to primitives. Components reference only this tier.",variant:"base",disabled:!1},argTypes:{variant:{control:"inline-radio",options:["base","clickable","selectable","expandable"]},disabled:{control:"boolean"},selected:{control:"boolean"}}},b={args:{variant:"base"},play:async({canvasElement:n})=>{const e=te(n);await re(e.getByTestId("ds-tile")).toBeInTheDocument()}},f={args:{variant:"clickable"}},x={args:{variant:"selectable"}},g={args:{variant:"expandable"}},h={args:{disabled:!0}},v={args:{defaultSelected:!0}},l={parameters:{controls:{disable:!0}},render:n=>a.jsx("div",{style:{display:"grid",gap:16},children:["base","clickable","selectable","expandable"].map(e=>a.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:a.jsx(j,{...n,variant:e})},e))})};var E,I,N;b.parameters={...b.parameters,docs:{...(E=b.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    variant: "base"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-tile")).toBeInTheDocument();
  }
}`,...(N=(I=b.parameters)==null?void 0:I.docs)==null?void 0:N.source}}};var q,B,V;f.parameters={...f.parameters,docs:{...(q=f.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    variant: "clickable"
  }
}`,...(V=(B=f.parameters)==null?void 0:B.docs)==null?void 0:V.source}}};var F,L,M;x.parameters={...x.parameters,docs:{...(F=x.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    variant: "selectable"
  }
}`,...(M=(L=x.parameters)==null?void 0:L.docs)==null?void 0:M.source}}};var R,W,D;g.parameters={...g.parameters,docs:{...(R=g.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    variant: "expandable"
  }
}`,...(D=(W=g.parameters)==null?void 0:W.docs)==null?void 0:D.source}}};var A,H,O;h.parameters={...h.parameters,docs:{...(A=h.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...(O=(H=h.parameters)==null?void 0:H.docs)==null?void 0:O.source}}};var P,$,z;v.parameters={...v.parameters,docs:{...(P=v.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    defaultSelected: true
  }
}`,...(z=($=v.parameters)==null?void 0:$.docs)==null?void 0:z.source}}};var C,G,J,Q,U;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div style={{
    display: "grid",
    gap: 16
  }}>\r
      {(["base", "clickable", "selectable", "expandable"] as const).map(variant => <div key={variant} style={{
      display: "flex",
      gap: 12,
      alignItems: "center"
    }}>\r
          <Tile {...args} variant={variant} />\r
        </div>)}\r
    </div>
}`,...(J=(G=l.parameters)==null?void 0:G.docs)==null?void 0:J.source},description:{story:"Every Figma variant side by side, to compare with Figma — Variant.",...(U=(Q=l.parameters)==null?void 0:Q.docs)==null?void 0:U.description}}};const ce=["Base","Clickable","Selectable","Expandable","Disabled","Selected","Matrix"];export{b as Base,f as Clickable,h as Disabled,g as Expandable,l as Matrix,x as Selectable,v as Selected,ce as __namedExportsOrder,oe as default};
