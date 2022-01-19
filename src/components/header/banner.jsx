import React from 'react'

export default function Banner() {
	return (
		<div className="banner grid center">
			<h2>A free platform to chat, meet, share your feelings and collaborate with your teammates!!!</h2>

			<div className="btn">
				Begin the journey
				<button className="btn-secondary">&rarr;</button>
			</div>

			<p>You first need to login/register to use our service.</p>
		</div>
	)
}