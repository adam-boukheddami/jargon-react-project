
export default function LoginField({fieldTitle, inputType, value, onChangeMethod}: 
    {fieldTitle: string, inputType: string, value: string, onChangeMethod: (e: React.SetStateAction<string>) => void}) {

    return (
        <label className="field">
            <span>{fieldTitle}</span>
            <input type={inputType} value={value} onChange={(e) => onChangeMethod(e.target.value)} required autoFocus />
        </label>
    )
}