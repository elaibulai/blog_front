// app/code-viewer/page.tsx（Server Component）
import styles from "./index.module.scss"
import fs from "fs/promises";
import path from "path";
import CodeBlock from "./block";

interface Props {
  config: any;
}

export default async function Page({ config }: Props) {
  
  const projectRoot = process.cwd();

  // 读目录下所有文件（可递归，看你目录结构）
  const files = await config.files;
  const contentArr = await Promise.all(
    files.map(async (item: any) => {
      const full = path.join(projectRoot, item?.path);
      const content = await fs.readFile(full, "utf8");
      return {
        type: item?.type,
        path: full,
        content,
        name: item?.path
      };
    }),
  );

  return (
    <div className={styles.container}>
      {contentArr?.map((item,index)=>{
        return (
          <div className={styles.item} key={index}>
             <CodeBlock type={item?.type} content={item?.content} name={item?.name} />
          </div>
        )
      })}
    </div>
  )
}
