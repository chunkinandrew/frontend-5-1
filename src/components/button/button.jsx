import styles from './button.module.css'

export const Button = ({ children, onСlick }) => {
	return (
		<button className={styles.button} onClick={onСlick}>
			{children}
		</button>
	)
}
