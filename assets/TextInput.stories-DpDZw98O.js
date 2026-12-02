import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{within as C,expect as U}from"./index-DH-M5T-F.js";import{r as g}from"./index-kmstmYw1.js";const c=g.forwardRef(function({size:s="md",invalid:p=!1,helperText:l,label:m,className:F,children:k,id:M,"aria-describedby":R,...D},L){const O=g.useId(),d=M??O,u=`${d}-help`,V=["ds-textinput",`ds-textinput--${s}`,F].filter(Boolean).join(" "),$=[R,l?u:null].filter(Boolean).join(" ")||void 0;return e.jsxs("div",{className:V,"data-testid":"ds-textinput",children:[m?e.jsx("label",{className:"ds-textinput__label",htmlFor:d,children:m}):null,e.jsx("input",{ref:L,id:d,className:"ds-textinput__field","aria-invalid":p||void 0,"aria-describedby":$,...D}),l?e.jsx("span",{id:u,className:p?"ds-textinput__help ds-textinput__help--invalid":"ds-textinput__help",children:l}):null,k]})});c.__docgenInfo={description:"Single-line text input.\n\nThe ref points to the `<input>`, so form libraries (register) and focus() work as they are.\n`className` goes on the outer wrapper, which also holds the label and helper text.",methods:[],displayName:"TextInput",props:{size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"Figma: Size",defaultValue:{value:'"md"',computed:!1}},invalid:{required:!1,tsType:{name:"boolean"},description:"Figma: Invalid",defaultValue:{value:"false",computed:!1}},helperText:{required:!1,tsType:{name:"string"},description:""},label:{required:!1,tsType:{name:"string"},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["Omit"]};const J={title:"Components/TextInput",component:c,tags:["autodocs"],parameters:{layout:"centered"},args:{label:"Token name",placeholder:"e.g. color-primary",helperText:"Use kebab-case",size:"md",invalid:!1},argTypes:{size:{control:"inline-radio",options:["sm","md","lg"]},helperText:{control:"text"},invalid:{control:"boolean"},label:{control:"text"}}},r={args:{size:"sm"},play:async({canvasElement:t})=>{const s=C(t);await U(s.getByTestId("ds-textinput")).toBeInTheDocument()}},n={args:{size:"md"}},i={args:{size:"lg"}},o={args:{invalid:!0}},a={parameters:{controls:{disable:!0}},render:t=>e.jsx("div",{style:{display:"grid",gap:16},children:["sm","md","lg"].map(s=>e.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:e.jsx(c,{...t,size:s})},s))})};var x,v,y;r.parameters={...r.parameters,docs:{...(x=r.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    size: "sm"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-textinput")).toBeInTheDocument();
  }
}`,...(y=(v=r.parameters)==null?void 0:v.docs)==null?void 0:y.source}}};var h,f,b;n.parameters={...n.parameters,docs:{...(h=n.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    size: "md"
  }
}`,...(b=(f=n.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};var I,T,z;i.parameters={...i.parameters,docs:{...(I=i.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    size: "lg"
  }
}`,...(z=(T=i.parameters)==null?void 0:T.docs)==null?void 0:z.source}}};var _,j,w;o.parameters={...o.parameters,docs:{...(_=o.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    invalid: true
  }
}`,...(w=(j=o.parameters)==null?void 0:j.docs)==null?void 0:w.source}}};var S,N,B,E,q;a.parameters={...a.parameters,docs:{...(S=a.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
          <TextInput {...args} size={size} />\r
        </div>)}\r
    </div>
}`,...(B=(N=a.parameters)==null?void 0:N.docs)==null?void 0:B.source},description:{story:"Every Figma variant side by side, to compare with Figma — Size.",...(q=(E=a.parameters)==null?void 0:E.docs)==null?void 0:q.description}}};const K=["Sm","Md","Lg","Invalid","Matrix"];export{o as Invalid,i as Lg,a as Matrix,n as Md,r as Sm,K as __namedExportsOrder,J as default};
