import posts from './blog.json';

export const collection = posts.posts.find(post => post.id === 'bf969336-db72-4082-887c-47ceb0c4d66a');
export const projects = collection?.blocks.flatMap((block, index, blocks) => {
  const image = blocks[index - 1]?.image;
  if (block.type !== 'HEADING' || !image || !/^\d+\. /.test(block.text)) return [];
  const [title, description] = block.text.replace(/^\d+\. /, '').split(' – ');
  return [{ title, description, id: image.id }];
}) ?? [];
