import"./Header.css";

interface HeaderProps {
    title: string;
    description: string;
}
const Header =({title, description}: HeaderProps) =>{
    return(
        <header className="header">
            <h1 className="header_title">{title}</h1>
            <p className="header_description">{description}</p>
        </header>
    )
}
export default Header;