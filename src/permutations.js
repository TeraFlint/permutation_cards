((global) =>
{
	const module = global.Permutations = {};
	
	// stolen and adapated from https://duncan-mcardle.medium.com/leetcode-problem-31-next-permutation-javascript-cc719cbc6737
	module.next = (permutation) => 
	{
		if (permutation.length <= 1)
		{
			return false;
		}

		let swap;
		for (let i = permutation.length - 2; i >= 0; i--)
		{
			if (permutation[i] < permutation[i + 1])
			{
				swap = i;
				break;
			}
		}
		for (let i = permutation.length - 1; i > swap; i--)
		{
			if (permutation[i] > permutation[swap])
			{
				[permutation[i], permutation[swap]] = [permutation[swap], permutation[i]];
				let chopped = permutation.splice(swap + 1);
				chopped.sort((a, b) => a - b);
				permutation.push(...chopped);
				return true;
			}
		}
		permutation.sort((a, b) => a - b);
		return false;
	};

	module.apply = (permutation, buffer) =>
	{
		console.assert(permutation.length === buffer.length, "permutation and buffer length do not match.");
		let result = Array(permutation.length);
		for (let i = 0; i < permutation.length; ++i)
		{
			result[i] = buffer[permutation[i]];
		}
		return result;
	};

	module.invert = (permutation) =>
	{
		let result = Array(permutation.length);
		for (let i = 0; i < permutation.length; ++i)
		{
			result[permutation[i]] = i;
		}
		return result;
	};

	module.rotate = (permutation) => module.invert([...permutation].reverse()).reverse();

	module.label = (permutation, config) => permutation.map((x) => String.fromCharCode((config.first_char || "1").charCodeAt(0) + x)).join("");

	module.list = (connections) => 
	{
		const result = [];
		let permutation = [...Array(connections).keys()];
		let index = 0;
		do
		{
			result.push(
			{ 
				index: index++, 
				permutation: [...permutation], 
				inverse: module.invert(permutation), 
				rotated: module.rotate(permutation) 
			});
		} while(module.next(permutation));
		return result;
	};
})(this);

