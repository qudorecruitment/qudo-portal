import {
	Line,
	Position,
	StatusNodeProps,
	WorkflowVisualizerProps,
} from '@/types';
import * as Icons from '@tabler/icons-react';
import React, { useEffect, useRef, useState } from 'react';

const StatusNode: React.FC<StatusNodeProps> = ({
	status,
	position,
	onUpdateStatus,
	onUpdateNode,
	onDeleteNode,
}) => {
	const [isEditing, setIsEditing] = useState(false);
	const [editName, setEditName] = useState(status.name);
	const [showIconPicker, setShowIconPicker] = useState(false);

	useEffect(() => {
		setEditName(status.name);
	}, [status]);

	// Check if this node is a leaf node (has no outgoing connections)
	const isLeafNode =
		!status.proceed_to_status_id && !status.reject_to_status_id;

	// Can only delete if it's a leaf node and not referenced by others
	const canDelete = isLeafNode;

	const commonIcons = [
		'IconClipboard',
		'IconUsers',
		'IconCheck',
		'IconX',
		'IconClock',
		'IconMail',
		'IconPhone',
		'IconBriefcase',
		'IconFileCheck',
		'IconUserCheck',
		'IconAlertCircle',
		'IconCircleCheck',
		'IconChecklist',
		'IconUserX',
	];

	const IconComponent = (Icons as any)[status.icon] || Icons.IconCircleDot;

	const handleSave = () => {
		if (editName !== status.name) {
			onUpdateNode(status.id, { name: editName });
		}
		setIsEditing(false);
	};

	const handleIconSelect = (iconName: string) => {
		onUpdateNode(status.id, { icon: iconName });
		setShowIconPicker(false);
	};

	return (
		<div
			className='absolute transform -translate-x-1/2 -translate-y-1/2'
			style={{
				left: position.x,
				top: position.y,
				zIndex: isEditing || showIconPicker ? 50 : 1,
			}}>
			<div
				className={`p-3 w-40 rounded-lg shadow-md ${
					status.is_rejection ? 'bg-red-50' : 'bg-white'
				}`}>
				<div className='flex flex-col items-center gap-1'>
					<div className='flex justify-end items-center w-full'>
						{canDelete && (
							<div
								className='cursor-pointer p-1 hover:bg-red-100 rounded text-red-600'
								onClick={() => onDeleteNode(status.id)}
								title='Delete node'>
								<Icons.IconTrash size={16} />
							</div>
						)}
					</div>
					<div className='w-full flex items-center justify-center'>
						<div
							className='cursor-pointer hover:bg-gray-100 rounded-full p-1'
							onClick={() => setShowIconPicker(true)}>
							<IconComponent size={20} />
						</div>
					</div>

					{/* Name */}
					{isEditing ? (
						<input
							type='text'
							value={editName}
							onChange={(e) => setEditName(e.target.value)}
							className='w-full px-2 py-0.5 border rounded text-sm'
							autoFocus
							onBlur={handleSave}
							onKeyDown={(e) => e.key === 'Enter' && handleSave()}
						/>
					) : (
						<div
							className='text-sm font-medium cursor-pointer hover:bg-gray-100 px-2 py-0.5 rounded w-full text-center'
							onClick={() => setIsEditing(true)}>
							{status.name}
						</div>
					)}

					{/* Action Buttons */}
					{(!status.proceed_to_status_id ||
						!status.reject_to_status_id) &&
						!status.is_rejection && (
							<div className='flex gap-1 mt-1'>
								{!status.proceed_to_status_id && (
									<div
										className='cursor-pointer p-1 hover:bg-green-100 rounded text-green-600'
										onClick={() =>
											onUpdateStatus(status.id, 'proceed')
										}>
										<Icons.IconArrowRight size={16} />
									</div>
								)}
								{!status.reject_to_status_id && (
									<div
										className='cursor-pointer p-1 hover:bg-red-100 rounded text-red-600'
										onClick={() =>
											onUpdateStatus(status.id, 'reject')
										}>
										<Icons.IconX size={16} />
									</div>
								)}
							</div>
						)}
				</div>

				{/* Icon Picker Popover */}
				{showIconPicker && (
					<div className='absolute left-1/2 transform -translate-x-1/2 mt-2 bg-white rounded-lg shadow-lg border p-2 w-48'>
						<div className='grid grid-cols-4 gap-1'>
							{commonIcons.map((iconName) => {
								const IconOption = (Icons as any)[iconName];
								return (
									<div
										key={iconName}
										className='p-1.5 hover:bg-gray-100 rounded cursor-pointer flex items-center justify-center'
										onClick={() =>
											handleIconSelect(iconName)
										}>
										<IconOption size={18} />
									</div>
								);
							})}
						</div>
					</div>
				)}
			</div>
		</div>
	);
};

const WorkflowVisualizer: React.FC<WorkflowVisualizerProps> = ({
	statuses,
	rootNodeId,
	onUpdateStatus,
	onUpdateNode,
	onDeleteNode,
}) => {
	const [positions, setPositions] = useState<Record<number, Position>>({});
	const [lines, setLines] = useState<Line[]>([]);
	const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
	const containerRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const calculateLayout = () => {
			const newPositions: Record<number, Position> = {};

			// Group statuses by their progression level
			const getStatusChain = (
				statusId: number | null,
				chain: Set<number> = new Set()
			): Set<number> => {
				if (!statusId) return chain;

				const status = statuses.find((s) => s.id === statusId);
				if (!status || chain.has(statusId)) return chain;

				chain.add(statusId);

				// Follow proceed path and combine results
				if (status.proceed_to_status_id) {
					const proceedChain = getStatusChain(
						status.proceed_to_status_id,
						chain
					);
					proceedChain.forEach((id) => chain.add(id));
				}
				return chain;
			};

			// Find all root nodes (there might be multiple flows)
			let rootNodes = statuses.filter((s) => s.is_root);

			if (rootNodeId) {
				rootNodes = rootNodes.filter((s) => s.id === rootNodeId);
			}

			// Process each flow separately
			rootNodes.forEach((rootNode, flowIndex) => {
				// Get the main progression chain
				const mainChain = Array.from(getStatusChain(rootNode.id));

				// Calculate positions for main chain
				mainChain.forEach((statusId, index) => {
					newPositions[statusId] = {
						x: 200 + flowIndex * 600, // Offset different flows horizontally
						y: 100 + index * 150,
					};
				});

				// Process rejection paths
				mainChain.forEach((statusId) => {
					const status = statuses.find((s) => s.id === statusId);
					if (status?.reject_to_status_id) {
						const rejectStatus = statuses.find(
							(s) => s.id === status.reject_to_status_id
						);
						if (rejectStatus) {
							newPositions[rejectStatus.id] = {
								x: newPositions[statusId].x + 300, // Place rejection nodes to the right
								y: newPositions[statusId].y,
							};
						}
					}
				});
			});

			let maxX = 0;
			let maxY = 0;
			Object.values(newPositions).forEach((pos) => {
				maxX = Math.max(maxX, pos.x);
				maxY = Math.max(maxY, pos.y);
			});

			setDimensions({
				width: maxX + 200, // 200px padding on the right
				height: maxY + 200, // 200px padding at the bottom
			});

			// Calculate lines
			const newLines: Line[] = [];
			statuses.forEach((status) => {
				if (
					status.proceed_to_status_id &&
					newPositions[status.id] &&
					newPositions[status.proceed_to_status_id]
				) {
					newLines.push({
						from: status.id,
						to: status.proceed_to_status_id,
						type: 'proceed',
					});
				}
				if (
					status.reject_to_status_id &&
					newPositions[status.id] &&
					newPositions[status.reject_to_status_id]
				) {
					newLines.push({
						from: status.id,
						to: status.reject_to_status_id,
						type: 'reject',
					});
				}
			});

			setPositions(newPositions);
			setLines(newLines);
		};

		calculateLayout();
	}, [statuses]);

	return (
		<div
			ref={containerRef}
			className='
            flex flex-col  border shadow-lg rounded-xl max-w-[1260px] w-[720px] h-full
            relative min-h-[600px] bg-white overflow-auto'>
			<div className='absolute'>
				<svg
					className='absolute pointer-events-none'
					style={{
						minWidth: Math.max(dimensions.width, 100),
						minHeight: Math.max(dimensions.height, 100),
					}}>
					{lines.map((line, index) => {
						const fromPos = positions[line.from];
						const toPos = positions[line.to];
						if (!fromPos || !toPos) return null;

						return (
							<g key={index}>
								<line
									x1={fromPos.x}
									y1={fromPos.y}
									x2={toPos.x}
									y2={toPos.y}
									stroke={
										line.type === 'proceed'
											? '#16a34a'
											: '#dc2626'
									}
									strokeWidth='2'
									strokeDasharray={
										line.type === 'reject' ? '4' : '0'
									}
								/>
								<circle
									cx={toPos.x}
									cy={toPos.y}
									r='4'
									fill={
										line.type === 'proceed'
											? '#16a34a'
											: '#dc2626'
									}
								/>
							</g>
						);
					})}
				</svg>
				{statuses.map((status) =>
					positions[status.id] ? (
						<StatusNode
							key={status.id}
							status={status}
							position={positions[status.id]}
							onUpdateStatus={onUpdateStatus}
							onUpdateNode={onUpdateNode}
							onDeleteNode={onDeleteNode}
						/>
					) : null
				)}
			</div>
		</div>
	);
};

export default WorkflowVisualizer;
