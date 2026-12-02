import{j as s}from"./jsx-runtime-D_zvdyIk.js";import{within as pe,expect as ue}from"./index-DH-M5T-F.js";import{r as b}from"./index-kmstmYw1.js";import{a as ge}from"./i18n-BX5gp-Y6.js";const c=t=>String(t).padStart(2,"0"),x=b.forwardRef(function({size:i="md",disabled:Q=!1,invalid:_=!1,label:U,helperText:f,hour24:n=!1,value:k,defaultValue:X,onValueChange:h,minuteStep:T=5,children:Y,className:Z,...ee},se){const r=ge(),ae=U??r.time,re=b.useId(),[te,ie]=b.useState(X??"09:00"),ne=k??te,[le="09",oe="00"]=ne.split(":"),l=Number(le),v=Number(oe),y=(e,a)=>{const z=`${c((e%24+24)%24)}:${c(a)}`;k===void 0&&ie(z),h==null||h(z)},j=l<12?"AM":"PM",M=n?l:l%12===0?12:l%12,ce=n?Array.from({length:24},(e,a)=>a):Array.from({length:12},(e,a)=>a===0?12:a),de=Array.from({length:Math.ceil(60/T)},(e,a)=>a*T),N=(e,a)=>n?e:a==="AM"?e===12?0:e:e===12?12:e+12,w=`${re}-help`,me=["ds-timepicker",`ds-timepicker--${i}`,Z].filter(Boolean).join(" ");return s.jsxs("div",{ref:se,className:me,"data-testid":"ds-timepicker",...ee,children:[s.jsxs("fieldset",{className:"ds-timepicker__set",disabled:Q,"aria-invalid":_||void 0,"aria-describedby":f?w:void 0,children:[s.jsxs("legend",{className:"ds-timepicker__legend",children:[ae," ",s.jsxs("span",{className:"ds-timepicker__format",children:["(",n?r.format24:r.format12,")"]})]}),s.jsxs("div",{className:"ds-timepicker__row",children:[s.jsx("select",{className:"ds-timepicker__select","aria-label":r.hour,value:M,onChange:e=>y(N(Number(e.target.value),j),v),children:ce.map(e=>s.jsx("option",{value:e,children:n?c(e):e},e))}),s.jsx("span",{className:"ds-timepicker__colon","aria-hidden":!0,children:":"}),s.jsx("select",{className:"ds-timepicker__select","aria-label":r.minute,value:v,onChange:e=>y(l,Number(e.target.value)),children:de.map(e=>s.jsx("option",{value:e,children:c(e)},e))}),n?null:s.jsxs("select",{className:"ds-timepicker__select ds-timepicker__select--meridiem","aria-label":r.meridiem,value:j,onChange:e=>y(N(M,e.target.value),v),children:[s.jsx("option",{value:"AM",children:r.am}),s.jsx("option",{value:"PM",children:r.pm})]})]})]}),f?s.jsx("span",{id:w,className:_?"ds-timepicker__help ds-timepicker__help--invalid":"ds-timepicker__help",children:f}):null,Y]})});x.__docgenInfo={description:`A field for entering a time.

Hours and minutes are **each a separate \`select\`**. A free-text box would have to accept "9 o'clock",
"09:00", "9 AM" and so on, so checking the input would never end; native selects are also much better on mobile.

The 12/24-hour format is shown on screen — if only "9:00" is visible, you can't tell whether it is AM or PM.
The three boxes make up one value, so they are grouped with \`fieldset\`+\`legend\` and screen readers read the name only once.`,methods:[],displayName:"TimePicker",props:{size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"Figma: Size",defaultValue:{value:'"md"',computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"Figma: Disabled",defaultValue:{value:"false",computed:!1}},invalid:{required:!1,tsType:{name:"boolean"},description:"Figma: Invalid",defaultValue:{value:"false",computed:!1}},label:{required:!1,tsType:{name:"string"},description:""},helperText:{required:!1,tsType:{name:"string"},description:""},hour24:{required:!1,tsType:{name:"boolean"},description:"Whether to use the 24-hour clock. The default is the 12-hour clock with AM/PM.",defaultValue:{value:"false",computed:!1}},value:{required:!1,tsType:{name:"string"},description:'"HH:MM" (always written in 24-hour time).'},defaultValue:{required:!1,tsType:{name:"string"},description:""},onValueChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},minuteStep:{required:!1,tsType:{name:"number"},description:"Gap between minute choices. With 5, the choices are 00·05·10…",defaultValue:{value:"5",computed:!1}},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["Omit"]};const be={title:"Components/TimePicker",component:x,tags:["autodocs"],parameters:{layout:"centered"},args:{label:"Sync time",defaultValue:"09:30",helperText:"Match the library publish time",size:"md",disabled:!1,invalid:!1},argTypes:{size:{control:"inline-radio",options:["sm","md","lg"]},disabled:{control:"boolean"},invalid:{control:"boolean"}}},d={args:{size:"sm"},play:async({canvasElement:t})=>{const i=pe(t);await ue(i.getByTestId("ds-timepicker")).toBeInTheDocument()}},m={args:{size:"md"}},p={args:{size:"lg"}},u={args:{disabled:!0}},g={args:{invalid:!0}},o={parameters:{controls:{disable:!0}},render:t=>s.jsx("div",{style:{display:"grid",gap:16},children:["sm","md","lg"].map(i=>s.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:s.jsx(x,{...t,size:i})},i))})};var S,I,q;d.parameters={...d.parameters,docs:{...(S=d.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    size: "sm"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-timepicker")).toBeInTheDocument();
  }
}`,...(q=(I=d.parameters)==null?void 0:I.docs)==null?void 0:q.source}}};var A,P,E;m.parameters={...m.parameters,docs:{...(A=m.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    size: "md"
  }
}`,...(E=(P=m.parameters)==null?void 0:P.docs)==null?void 0:E.source}}};var B,D,F;p.parameters={...p.parameters,docs:{...(B=p.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    size: "lg"
  }
}`,...(F=(D=p.parameters)==null?void 0:D.docs)==null?void 0:F.source}}};var H,O,V;u.parameters={...u.parameters,docs:{...(H=u.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...(V=(O=u.parameters)==null?void 0:O.docs)==null?void 0:V.source}}};var $,R,L;g.parameters={...g.parameters,docs:{...($=g.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    invalid: true
  }
}`,...(L=(R=g.parameters)==null?void 0:R.docs)==null?void 0:L.source}}};var W,C,G,J,K;o.parameters={...o.parameters,docs:{...(W=o.parameters)==null?void 0:W.docs,source:{originalSource:`{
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
          <TimePicker {...args} size={size} />\r
        </div>)}\r
    </div>
}`,...(G=(C=o.parameters)==null?void 0:C.docs)==null?void 0:G.source},description:{story:"Every Figma variant side by side, to compare with Figma — Size.",...(K=(J=o.parameters)==null?void 0:J.docs)==null?void 0:K.description}}};const xe=["Sm","Md","Lg","Disabled","Invalid","Matrix"];export{u as Disabled,g as Invalid,p as Lg,o as Matrix,m as Md,d as Sm,xe as __namedExportsOrder,be as default};
