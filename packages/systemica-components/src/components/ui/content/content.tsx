import { FunctionalComponent, h } from '@stencil/core';
import { NodeType, Node, MarkType, Mark } from '../../../api/APIClient';

export interface ContentNodeProps {
  data: Node
}

const MarkTagResolver = {
  [MarkType.Bold]: 'strong',
  [MarkType.Link]: 'a',
  [MarkType.Italic]: 'em',
  [MarkType.Strike]: 'del',
  [MarkType.Underline]: 'u',
};

const NodeTagResolver = {
  [NodeType.Paragraph]: 'p',
  [NodeType.HardBreak]: 'br',
  [NodeType.Heading]: 'h2',
  [NodeType.ListItem]: 'li',
  [NodeType.OrderedList]: 'ol',
  [NodeType.TableHeader]: 'th',
  [NodeType.TableRow]: 'tr',
  [NodeType.TableCell]: 'td',
  [NodeType.BulletList]: 'ul',
};

const isNodeTagSelfClosing = (node: Node): boolean => {
  return (
    node.type === NodeType.HorizontalRule ||
    node.type === NodeType.HardBreak
  )
}

export const MarkBuilder = (mark: Mark, content: any) => {
  const MarkTag = MarkTagResolver[mark.type];
  return (
    <MarkTag {...mark.attrs}>
      {content}
    </MarkTag>
  )
}

export const MarkWrap = (node: Node, content: any) => {
  if(!node.marks?.length) return content;

  return node.marks.reduce((acc, curr) => {
    return MarkBuilder(curr, acc);
  }, content)
}

export const Content:FunctionalComponent<ContentNodeProps> = ({data}) => {

  if (data.type === NodeType.Text) {
    return MarkWrap(data, data.text);
  }

  return data.content?.map((node) => {

    if(node.type === NodeType.Text) return (<Content data={node} />);

    const NodeTag = NodeTagResolver[node.type];
    return MarkWrap(
      node,
      !isNodeTagSelfClosing(node) ?
        (
          <NodeTag {...node.attrs}>
            <Content data={node} />
          </NodeTag>
        ) :
        (<NodeTag {...node.attrs} />)
    );
  });
}

export const isEmptyContent = (content?: Node) => {
  return !content || content?.content?.length === 0;
}

