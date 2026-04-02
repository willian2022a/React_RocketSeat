import InputText from "./input-text";
import SearchIcon from "../assets/icons/search.svg?react";
import React from "react";
import { debounce } from "../helpers/utils";
import usePhotos from "../contexts/photos/hooks/use-photos";


export default function PhotosSearch(){
  const [inputValue, setInputValue] = React.useState("");
  const {filters} = usePhotos();

  // eslint-disable-next-line @typescript-eslint/no-unused-vars, react-hooks/exhaustive-deps
  const debouncedSetValue = React.useCallback(
    debounce((value:string) => {
      console.log("debounce: "+value)
      filters.setQ(value)
    }, 1000),
    [filters.setQ]
  )

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>){
    const value = e.target.value;
    console.log(value)
    setInputValue(value)
    debouncedSetValue(value)
  }

  return <InputText
    icon={SearchIcon}
    placeholder="Buscar fotos"
    className="flex-1"
    value={inputValue}
    onChange={handleInputChange}
  >
  </InputText>
}