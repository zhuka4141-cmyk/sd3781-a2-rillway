import{j as i}from"./jsx-runtime-D_zvdyIk.js";import{within as L,expect as q}from"./index-DH-M5T-F.js";import{r as W}from"./index-kmstmYw1.js";const d=W.forwardRef(function({tone:e="neutral",className:_,children:D,...F},R){const A=["ds-badge",`ds-badge--${e}`,_].filter(Boolean).join(" ");return i.jsx("div",{ref:R,className:A,"data-testid":"ds-badge",...F,children:D})});d.__docgenInfo={description:"",methods:[],displayName:"Badge",props:{tone:{required:!1,tsType:{name:"union",raw:'"neutral" | "info" | "success" | "warning" | "danger"',elements:[{name:"literal",value:'"neutral"'},{name:"literal",value:'"info"'},{name:"literal",value:'"success"'},{name:"literal",value:'"warning"'},{name:"literal",value:'"danger"'}]},description:"Figma: Tone",defaultValue:{value:'"neutral"',computed:!1}},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["HTMLAttributes"]};const k="https://www.figma.com/design/SAMPLEKEY123/?node-id=0-5200",K={title:"Components/Badge",component:d,tags:["autodocs"],parameters:{layout:"centered",design:{type:"figma",url:k}},args:{tone:"neutral",children:"Badge"},argTypes:{tone:{control:"select",options:["neutral","info","success","warning","danger"]},children:{control:"text"}}},r={args:{tone:"neutral"},play:async({canvasElement:n})=>{const e=L(n);await q(e.getByTestId("ds-badge")).toBeInTheDocument()}},s={args:{tone:"info"}},t={args:{tone:"success"}},o={args:{tone:"warning"}},c={args:{tone:"danger"}},a={parameters:{controls:{disable:!0}},render:n=>i.jsx("div",{style:{display:"grid",gap:16},children:["neutral","info","success","warning","danger"].map(e=>i.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:i.jsx(d,{...n,tone:e})},e))})};var l,p,g;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    tone: "neutral"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-badge")).toBeInTheDocument();
  }
}`,...(g=(p=r.parameters)==null?void 0:p.docs)==null?void 0:g.source}}};var m,u,f;s.parameters={...s.parameters,docs:{...(m=s.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    tone: "info"
  }
}`,...(f=(u=s.parameters)==null?void 0:u.docs)==null?void 0:f.source}}};var y,v,w;t.parameters={...t.parameters,docs:{...(y=t.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    tone: "success"
  }
}`,...(w=(v=t.parameters)==null?void 0:v.docs)==null?void 0:w.source}}};var x,h,B;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    tone: "warning"
  }
}`,...(B=(h=o.parameters)==null?void 0:h.docs)==null?void 0:B.source}}};var I,T,b;c.parameters={...c.parameters,docs:{...(I=c.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    tone: "danger"
  }
}`,...(b=(T=c.parameters)==null?void 0:T.docs)==null?void 0:b.source}}};var S,E,j,M,N;a.parameters={...a.parameters,docs:{...(S=a.parameters)==null?void 0:S.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div style={{
    display: "grid",
    gap: 16
  }}>\r
      {(["neutral", "info", "success", "warning", "danger"] as const).map(tone => <div key={tone} style={{
      display: "flex",
      gap: 12,
      alignItems: "center"
    }}>\r
          <Badge {...args} tone={tone} />\r
        </div>)}\r
    </div>
}`,...(j=(E=a.parameters)==null?void 0:E.docs)==null?void 0:j.source},description:{story:"Every Figma variant side by side, to compare with Figma — Tone.",...(N=(M=a.parameters)==null?void 0:M.docs)==null?void 0:N.description}}};const O=["Neutral","Info","Success","Warning","Danger","Matrix"];export{c as Danger,s as Info,a as Matrix,r as Neutral,t as Success,o as Warning,O as __namedExportsOrder,K as default};
