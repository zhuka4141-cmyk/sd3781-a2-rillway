import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{within as C,expect as H}from"./index-DH-M5T-F.js";import{r as g}from"./index-kmstmYw1.js";const c=g.forwardRef(function({size:a="md",invalid:m=!1,helperText:l,label:p,className:q,children:F,id:R,"aria-describedby":L,...V},k){const A=g.useId(),d=R??A,u=`${d}-help`,D=["ds-textarea",`ds-textarea--${a}`,q].filter(Boolean).join(" "),$=[L,l?u:null].filter(Boolean).join(" ")||void 0;return e.jsxs("div",{className:D,"data-testid":"ds-textarea",children:[p?e.jsx("label",{className:"ds-textarea__label",htmlFor:d,children:p}):null,e.jsx("textarea",{ref:k,id:d,className:"ds-textarea__field","aria-invalid":m||void 0,"aria-describedby":$,...V}),l?e.jsx("span",{id:u,className:m?"ds-textarea__help ds-textarea__help--invalid":"ds-textarea__help",children:l}):null,F]})});c.__docgenInfo={description:"Multi-line text input. The ref points to the `<textarea>`.\n`children` goes below the helper text, not inside the textarea (set the textarea's value with value/defaultValue).",methods:[],displayName:"Textarea",props:{size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"Figma: Size",defaultValue:{value:'"md"',computed:!1}},invalid:{required:!1,tsType:{name:"boolean"},description:"Figma: Invalid",defaultValue:{value:"false",computed:!1}},helperText:{required:!1,tsType:{name:"string"},description:""},label:{required:!1,tsType:{name:"string"},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["TextareaHTMLAttributes"]};const K={title:"Components/Textarea",component:c,tags:["autodocs"],parameters:{layout:"centered"},args:{label:"Reason for change",placeholder:"A note for reviewers",helperText:"Saved together with the lock diff",rows:3,size:"md",invalid:!1},argTypes:{size:{control:"inline-radio",options:["sm","md","lg"]},helperText:{control:"text"},invalid:{control:"boolean"},label:{control:"text"}}},t={args:{size:"sm"},play:async({canvasElement:r})=>{const a=C(r);await H(a.getByTestId("ds-textarea")).toBeInTheDocument()}},n={args:{size:"md"}},i={args:{size:"lg"}},o={args:{invalid:!0}},s={parameters:{controls:{disable:!0}},render:r=>e.jsx("div",{style:{display:"grid",gap:16},children:["sm","md","lg"].map(a=>e.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:e.jsx(c,{...r,size:a})},a))})};var x,v,h;t.parameters={...t.parameters,docs:{...(x=t.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    size: "sm"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-textarea")).toBeInTheDocument();
  }
}`,...(h=(v=t.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};var f,y,T;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    size: "md"
  }
}`,...(T=(y=n.parameters)==null?void 0:y.docs)==null?void 0:T.source}}};var b,z,_;i.parameters={...i.parameters,docs:{...(b=i.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    size: "lg"
  }
}`,...(_=(z=i.parameters)==null?void 0:z.docs)==null?void 0:_.source}}};var I,w,j;o.parameters={...o.parameters,docs:{...(I=o.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    invalid: true
  }
}`,...(j=(w=o.parameters)==null?void 0:w.docs)==null?void 0:j.source}}};var S,B,E,M,N;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
          <Textarea {...args} size={size} />\r
        </div>)}\r
    </div>
}`,...(E=(B=s.parameters)==null?void 0:B.docs)==null?void 0:E.source},description:{story:"Every Figma variant side by side, to compare with Figma — Size.",...(N=(M=s.parameters)==null?void 0:M.docs)==null?void 0:N.description}}};const P=["Sm","Md","Lg","Invalid","Matrix"];export{o as Invalid,i as Lg,s as Matrix,n as Md,t as Sm,P as __namedExportsOrder,K as default};
