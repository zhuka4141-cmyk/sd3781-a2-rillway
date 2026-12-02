import{j as s}from"./jsx-runtime-D_zvdyIk.js";import{within as ne,expect as ce}from"./index-DH-M5T-F.js";import{r as n}from"./index-kmstmYw1.js";import{a as oe}from"./refs-BhkBxlq1.js";import{a as ie}from"./i18n-BX5gp-Y6.js";function le(t,a){var o;const r=(o=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value"))==null?void 0:o.set;r==null||r.call(t,a),t.dispatchEvent(new Event("input",{bubbles:!0}))}const E=n.forwardRef(function({size:a="md",expandable:r=!1,label:o,placeholder:G,onClear:h,className:J,children:Q,value:g,defaultValue:U,onChange:f,onKeyDown:y,onBlur:x,disabled:v,...X},Y){const b=ie(),j=o??b.search,Z=G??b.searchPlaceholder,S=n.useRef(null),[K,ee]=n.useState(String(U??"")),i=g!==void 0?String(g??""):K,[se,w]=n.useState(!1),[k,T]=n.useState(!1),l=r&&!se&&i==="";n.useEffect(()=>{var e;k&&!l&&((e=S.current)==null||e.focus(),T(!1))},[k,l]);const ae=e=>{g===void 0&&ee(e.target.value),f==null||f(e)},z=()=>{const e=S.current;e&&(le(e,""),h==null||h(),e.focus())},re=e=>{y==null||y(e),!(e.defaultPrevented||e.key!=="Escape")&&(i!==""?(e.preventDefault(),z()):r&&w(!1))},te=["ds-search",`ds-search--${a}`,r&&"ds-search--expandable",l&&"ds-search--collapsed",J].filter(Boolean).join(" "),_=s.jsxs("svg",{className:"ds-search__glyph",viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":!0,focusable:"false",children:[s.jsx("circle",{cx:"7",cy:"7",r:"4.5",stroke:"currentColor",strokeWidth:"1.5",fill:"none"}),s.jsx("path",{d:"M10.5 10.5L14 14",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]});return s.jsxs("div",{className:te,role:"search","data-testid":"ds-search",children:[l?s.jsx("button",{type:"button",className:"ds-search__toggle","aria-label":j,disabled:v,onClick:()=>{w(!0),T(!0)},children:_}):s.jsxs(s.Fragment,{children:[s.jsx("span",{className:"ds-search__icon",children:_}),s.jsx("input",{ref:oe(Y,S),type:"search",className:"ds-search__field","aria-label":j,placeholder:Z,value:i,disabled:v,onChange:ae,onKeyDown:re,onBlur:e=>{x==null||x(e),r&&e.currentTarget.value===""&&w(!1)},...X}),i!==""&&!v?s.jsx("button",{type:"button",className:"ds-search__clear","aria-label":b.clearSearch,onClick:z,children:s.jsx("svg",{viewBox:"0 0 16 16",width:"14",height:"14","aria-hidden":!0,focusable:"false",children:s.jsx("path",{d:"M4 4l8 8M12 4l-8 8",stroke:"currentColor",strokeWidth:"1.5",fill:"none",strokeLinecap:"round"})})}):null]}),Q]})});E.__docgenInfo={description:"Search field.\n\n`input[type=search]` + a magnifying-glass icon + a clear button. The outer wrapper is a `role=search` landmark.\nThe clear button appears once there is a value, and Esc also clears it. The ref points to the input.",methods:[],displayName:"Search",props:{size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"Figma: Size",defaultValue:{value:'"md"',computed:!1}},expandable:{required:!1,tsType:{name:"boolean"},description:"Figma: Expandable — while the field is empty, only the magnifying-glass button is shown.",defaultValue:{value:"false",computed:!1}},label:{required:!1,tsType:{name:"string"},description:"Accessible name (what screen readers announce). It is not shown on screen (the placeholder does not count as a name)."},onClear:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Called when the field is emptied with the clear button or the Esc key. onChange is also called, with an empty value."},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["Omit"]};const ge={title:"Components/Search",component:E,tags:["autodocs"],parameters:{layout:"centered"},args:{label:"Search tokens",placeholder:"Search by token name",size:"md",expandable:!1},argTypes:{size:{control:"inline-radio",options:["sm","md","lg"]},expandable:{control:"boolean"}}},d={args:{size:"sm"},play:async({canvasElement:t})=>{const a=ne(t);await ce(a.getByTestId("ds-search")).toBeInTheDocument()}},p={args:{size:"md"}},m={args:{size:"lg"}},u={args:{expandable:!0}},c={parameters:{controls:{disable:!0}},render:t=>s.jsx("div",{style:{display:"grid",gap:16},children:["sm","md","lg"].map(a=>s.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:s.jsx(E,{...t,size:a})},a))})};var I,N,M;d.parameters={...d.parameters,docs:{...(I=d.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    size: "sm"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-search")).toBeInTheDocument();
  }
}`,...(M=(N=d.parameters)==null?void 0:N.docs)==null?void 0:M.source}}};var F,L,q;p.parameters={...p.parameters,docs:{...(F=p.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    size: "md"
  }
}`,...(q=(L=p.parameters)==null?void 0:L.docs)==null?void 0:q.source}}};var R,B,O;m.parameters={...m.parameters,docs:{...(R=m.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    size: "lg"
  }
}`,...(O=(B=m.parameters)==null?void 0:B.docs)==null?void 0:O.source}}};var A,P,V;u.parameters={...u.parameters,docs:{...(A=u.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    expandable: true
  }
}`,...(V=(P=u.parameters)==null?void 0:P.docs)==null?void 0:V.source}}};var W,C,D,H,$;c.parameters={...c.parameters,docs:{...(W=c.parameters)==null?void 0:W.docs,source:{originalSource:`{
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
          <Search {...args} size={size} />\r
        </div>)}\r
    </div>
}`,...(D=(C=c.parameters)==null?void 0:C.docs)==null?void 0:D.source},description:{story:"Every Figma variant side by side, to compare with Figma — Size.",...($=(H=c.parameters)==null?void 0:H.docs)==null?void 0:$.description}}};const fe=["Sm","Md","Lg","Expandable","Matrix"];export{u as Expandable,m as Lg,c as Matrix,p as Md,d as Sm,fe as __namedExportsOrder,ge as default};
