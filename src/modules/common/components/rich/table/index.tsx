import { ComponentSharedRichTable, Maybe } from "@/types/gpl/graphql";
import s from "./index.module.scss";

interface Props {
  param: Maybe<ComponentSharedRichTable> | undefined;
}

export default function Table({ param }: Props) {
  return (
    <>
      <div className={s.content}>
        <div className={s.center}>
          <table>
            <thead>
              {param?.thead?.tr?.map((item, index) => {
                return (
                  <tr key={index}>
                    {item?.th?.map((it, i) => {
                      return <th key={i}>{it?.text}</th>;
                    })}
                  </tr>
                );
              })}
            </thead>
            <tbody>
              {param?.tbody?.tr?.map((item, index) => {
                return (
                  <tr key={index}>
                    {item?.td?.map((it, i) => {
                      return (
                        <td key={i}>{it?.text}</td>
                      )
                    })}

                  </tr>
                );
              })}


            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
